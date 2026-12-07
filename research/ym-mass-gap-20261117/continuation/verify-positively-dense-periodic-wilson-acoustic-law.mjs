
let n=0;const ok=(x,s)=>{if(!x)throw Error(s);n++};
function mul(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((a,v,k)=>a+v*B[k][j],typeof r[0]==='bigint'?0n:0)))}
const add=(A,B)=>A.map((r,i)=>r.map((v,j)=>v+B[i][j]));
function coeff(rs){
 let P=[[1n,0n],[0n,1n]],D=[[0n,0n],[0n,0n]];
 for(const r of rs){
  const A=[[1n,r],[0n,1n]],Z=[[-r,0n],[-1n,0n]];
  D=add(mul(Z,P),mul(A,D));P=mul(A,P);
 }
 return D[0][0]+D[1][1];
}
for(let period=1;period<=16;period++)for(let s=1;s<=64;s++){
 const x=Array.from({length:period},(_,i)=>BigInt(1+(s*s+17*i*i+3*s*i)%149));
 ok(coeff(x)===-BigInt(period)*x.reduce((a,b)=>a+b,0n),"exact discriminant coefficient");
}
function evalDelta(rs,z){
 let A=[[1,0],[0,1]];
 for(const r of rs)A=mul([[1-r*z,r],[-z,1]],A);
 return A[0][0]+A[1][1];
}
function root(rs,kappa){
 const p=rs.length;let a=0,b=2*kappa*kappa*p/rs.reduce((a,b)=>a+b);
 const target=-4*Math.sin(p*kappa/2)**2;
 for(let k=0;k<55;k++){let mid=(a+b)/2;if(evalDelta(rs,mid)-2>target)a=mid;else b=mid}
 return (a+b)/2;
}
function open(h,rs,j){
 const p=Array.from({length:h},(_,i)=>1/rs[i%rs.length]),u0=4*Math.max(...p)+1;
 function ct(z){let a=0,q=1;for(let i=0;i<h-1;i++){
 q=p[i]+p[i+1]-z-(i===0?0:p[i]*p[i]/q);if(Math.abs(q)<1e-18)q=-1e-18;a+=q<0;}return a;}
 let l=0,u=u0;for(let k=0;k<56;k++){const x=(u+l)/2;if(ct(x)<j)l=x;else u=x}
 return (l+u)/2;
}
const obs=[];
for(const r of [[.5,2],[1,2,8],[.25,.5,3,7,2],[1,1,1,6,6,6]]) {
 const eff=r.length/r.reduce((a,b)=>a+b);
 for(const k of [.0005,.001,.002,.005,.01])ok(Math.abs(root(r,k)/(k*k*eff)-1)<.002,"Floquet acoustic speed");
 for(const h of [128,256,512,1024]){
  let sum=0;
  for(let j=1;j<=Math.floor(h/16);j++){
   const eig=open(h,r,j),e=2*Math.asinh(Math.sqrt(eig)/2);
   if(j<=3&&h>=512)ok(Math.abs(e/(Math.PI*Math.sqrt(eff)*j/h)-1)<.03,"open acoustic limit");
   sum+=1/e;
  }
  obs.push([r.length,h,sum/(h-1),eff]);
 }
 const a=obs.at(-4),b=obs.at(-1),s=(b[2]-a[2])/Math.log(8);
 ok(Math.abs(s*Math.PI*Math.sqrt(eff)-1)<.04,"open inverse energy log slope");
}
console.log({checks:n,obs});
