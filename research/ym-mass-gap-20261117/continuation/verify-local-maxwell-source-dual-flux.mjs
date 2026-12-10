// Exact Gaussian coefficient identities and separate continuum quadrature sanity checks.
function verify(){
const P=65521,m=x=>(x%P+P)%P;
function inv(x){let r=1,k=P-2;x=m(x);if(!x)throw Error("singular");for(;k;k>>=1,x=m(x*x))if(k&1)r=m(r*x);return r;}
const d=(x,y)=>m(x*inv(y));
function assert(x,y){if(!x)throw Error(y);}
let divChecks=0,energyChecks=0,wickChecks=0;
for(let dim=2;dim<=8;dim++)for(let t=1;t<=36;t++){
 const C=Array.from({length:dim},(_,i)=>d(t+i+2,2*t+2*i+3+(i%3))),b=C.map((c,i)=>(t*7+i*3)%23-7),l=C.map(inv);
 const A=b.map((x,i)=>b.map((y,j)=>d(x*y,l[i]+l[j])));
 for(let i=0;i<dim;i++)for(let j=0;j<dim;j++){
   assert(m(A[i][j]*(l[i]+l[j]))===m(b[i]*b[j]),"div quadratic");divChecks++;
 }
 assert(m(-2*A.reduce((u,row,i)=>u+row[i],0))===m(-C.reduce((u,c,i)=>u+b[i]*b[i]*c,0)),"div constant");divChecks++;
 const norm=m(A.reduce((r,row)=>r+row.reduce((u,x,j)=>m(u+4*m(x*x)*C[j]),0),0));
 const dual=m(A.reduce((r,row,i)=>r+row.reduce((u,x,j)=>m(u+2*m(x*b[i]*b[j])*m(C[i]*C[j])),0),0));
 assert(norm===dual,"flux dual");energyChecks++;
 const points=Array.from({length:dim},(_,i)=>i), get=(i,j,k,l)=> m(Number(i===j&&k===l)*C[i]*C[k]+Number(i===k&&j===l)*C[i]*C[j]+Number(i===l&&j===k)*C[i]*C[j]);
 let fourth=0;for(const i of points)for(const j of points)for(const k of points)for(const z of points)fourth=m(fourth+b[i]*b[j]*b[k]*b[z]*get(i,j,k,z));
 const s=m(b.reduce((c,x,i)=>c+x*x*C[i],0));assert(fourth===m(3*s*s),"Wick fourth moment");wickChecks++;
}
const numeric=[];
for(const ratio of [2.25,3,4,8,16,Infinity])for(const n of [120,240,480]){
 const hi=36,dp=hi/n;
 const v=Array.from({length:n},(_,j)=>{
   const x=(j+0.5)*dp;
   if(ratio===Infinity){const w=x**3/(Math.exp(2*x)+1);return [w,2*x/(1+Math.exp(-2*x))];}
   const th=ratio*x/2,g=(Math.cosh(th)+Math.cosh(th-2*x))/(2*x*Math.sinh(th));
   return [x**4*g/(2*Math.cosh(x)**2),1/g];
 });
 const tot=v.reduce((a,x)=>a+x[0],0);
 const cost=v.reduce((a,p)=>a+v.reduce((b,q)=>b+p[0]*q[0]/(p[1]+q[1]),0),0)/(tot*tot);
 numeric.push({ratio:Number.isFinite(ratio)?ratio:"infinity",n,cost,radialIntegral:tot*dp});
}
return {prime:P,divChecks,energyChecks,wickChecks,numeric};
}
console.log(JSON.stringify(verify(),null,2));
