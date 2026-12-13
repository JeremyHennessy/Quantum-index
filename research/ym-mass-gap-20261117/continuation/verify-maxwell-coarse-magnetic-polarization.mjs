// Exact transverse-vector reconstruction and direct continuum quadrature.
// Run: node verify-maxwell-coarse-magnetic-polarization.mjs
const check=(t,m)=>{if(!t)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const V=(a,j,b,k)=>a.map((x,i)=>x*j+b[i]*k);
const M=(r,v)=>r.map(a=>dot(a,v));
const rots=[
 [[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]],
 [[1n,0n,0n],[0n,0n,1n],[0n,-1n,0n]],
 [[-3n,-4n,0n],[4n,-3n,0n],[0n,0n,5n]],
 [[2n,-2n,1n],[1n,2n,2n],[-2n,-1n,2n]]
].map(r=>[r,dot(r[0],r[0])]);
let entries=0,projections=0;
for(const [R,R2] of rots){
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)check(dot(R[i],R[j])===(i===j?R2:0n),"scaled rotation");
 for(let i=0n;i<=13n;i++)for(let j=0n;j<=15n;j++){
  if(i===0n&&j===0n)continue;
  const d=i*i+j*j,h=i*i-j*j,b=2n*i*j;
  const x=M(R,[d,0n,0n]),y=M(R,[0n,d,0n]),u=M(R,[0n,0n,d]);
  const v=M(R,[b,0n,h]),v1=M(R,[h,0n,-b]);
  for(let k=1n;k<=7n;k++)for(let l=1n;l<=7n;l++)for(const e of [1n,-1n]){
   const K=V(u,k,v,e*l), W=R2*d*d, sHalf=e*k*l*(d-h);
   let FF=0n,UU=0n,FU=0n;
   for(const [a,ep] of [y,x].entries())for(const [b_,eq] of [y,v1].entries()){
    const cp=cross(u,ep),cq=cross(v,eq);
    // E, U and F in common denominator W^2; Long in W^3.
    const E=e*dot(ep,eq)*W, U=-e*dot(cp,cq), F=E+U;
    const Long=-e*dot(cp,K)*dot(cq,K);
    check(F*k*l*d*W===e*(sHalf*U*W+Long*d),"two-tensor identity");
    check(F===(a===b_?(a===0?1n:-1n)*e*W*W*(d-h)/d:0n),"signed pair entries");
    FF+=F*F; UU+=U*U; FU+=F*U;entries++;
   }
   check(FF>0n?FU*FU*2n*(d*d+h*h)===FF*UU*(d-h)*(d-h):FU===0n,"optimal scalar fraction");
   projections++;
  }
 }
}
function quad(f,a,b,n=24000){
 let s=f(a)+f(b);const h=(b-a)/n;
 for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);
 return s*h/3;
}
const rows=[];
for(const q of [0.8,1,2.1])for(const period of [0.7,3,17,Infinity]){
 for(const d of [2**-12,2**-30,2**-80,2**-240]){
  const e=q+d,mid=(e+d)/2,tmax=Math.log(mid/d);
  const w=x=>period===Infinity?1:-1/Math.expm1(-period*x);
  const factors=t=>{
   const k=d*Math.exp(t),l=e+d-k,delta=2*d*e/(k*l);
   return [k*w(k)*w(l),delta*delta/(2*(1+(1-delta)**2))];
  };
  const den=quad(t=>factors(t)[0],0,tmax),num=quad(t=>{const [z,R]=factors(t);return z*R},0,tmax);
  const A=period===Infinity?num/den*q/(Math.PI*d):(num/den)*Math.log(1/d)/(Math.PI/4);
  rows.push({q,B:String(period),d,ratio:A});
  if(d===2**-240)check(Math.abs(A-1)<0.11,"endpoint constant");
 }
}
const int1=quad(t=>1/(1+t*t),0,1);
const int2=quad(t=>t/((1-t)**2+t*t),0,1);
check(Math.abs(int1-Math.PI/4)<1e-12,"vacuum endpoint complement");
check(Math.abs(int2-Math.PI/4)<1e-12,"thermal endpoint integral");
console.log(JSON.stringify({entries,projections,quadratures:rows.length,final:rows.filter(x=>x.d===2**-240)}));
