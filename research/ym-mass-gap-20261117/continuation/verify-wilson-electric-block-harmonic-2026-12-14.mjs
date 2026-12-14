// Exact rectangular Dirichlet responses and a two-vertex radial-kernel control.
const ck=(x,m)=>{if(!x)throw Error(m);};
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"bad denominator");if(b<0n){a=-a;b=-b;}const z=gcd(a,b);return [a/z,b/z];};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>q(a[0]*b[1],a[1]*b[0]), num=x=>Number(x[0])/Number(x[1]);
function solve(R){
 const P=[];for(let x=0;x<R;x++)for(let y=0;y<R;y++)for(let z=0;z<R;z++)P.push([x,y,z]);
 const n=P.length,c=P.findIndex(x=>x.every(y=>y===Math.floor((R-1)/2)));
 const adj=(a,b)=>a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)===1;
 const A=P.map((a,i)=>[...P.map((b,j)=>q(i===j?6:adj(a,b)?-1:0)),q(i===c?1:0)]);
 for(let j=0;j<n;j++){
  const p=A[j][j];ck(p[0]>0n,"Dirichlet pivot not positive");
  for(let k=j;k<=n;k++)A[j][k]=div(A[j][k],p);
  for(let i=0;i<n;i++)if(i!==j&&A[i][j][0]){
   const b=neg(A[i][j]);
   for(let k=j;k<=n;k++)A[i][k]=add(A[i][k],mul(b,A[j][k]));
  }
 }
 const G=A.map(x=>x[n]), boundary=P.flatMap((x,i)=>x.flatMap(v=>[...v===0?[G[i]]:[],...v===R-1?[G[i]]:[]]));
 ck(G.every(a=>a[0]>0n),"Dirichlet Green positivity");
 ck(boundary.length===6*R*R&&String(boundary.reduce(add,q(0)))==="1,1","harmonic measure row sum");
 const max=boundary.reduce((a,b)=>num(a)>num(b)?a:b,q(0));
 ck(num(max)*6*R*R>=1-1e-13,"single-neighbor lower bound");
 return {R,centerGreen:G[c].map(String),largestHarmonic:max.map(String),boundary:boundary.length};
}
const cubes=[1,2,3,4].map(solve);
// Same interior radial SU(2) kernel in two vertex conditionals.  Log images
// are normalized by the principal term, avoiding a false underflow at cold beta.
const pi=Math.PI,a=pi/3,b=5*pi/12;
const Ldiag=6/35,Loff=1/35, h0=[a,a], h1=[a+Ldiag*(b-a),a+Loff*(b-a)];
function logF(beta,x,y){
 const d=(x-y)**2;
 let sum=0;
 for(let m=-5;m<=5;m++)sum+=Math.exp(-(((x-y-2*pi*m)**2)-d)/(4*beta))-Math.exp(-(((x+y-2*pi*m)**2)-d)/(4*beta));
 ck(sum>0,"interior image kernel positive");
 return -d/(4*beta)-Math.log(Math.sin(x)*Math.sin(y))+Math.log(sum);
}
function quad(beta){
 const M=160,sig=Math.sqrt(2*beta*Ldiag);
 const lo=[a-8*sig,a-8*sig],hi=[h1[0]+8*sig,h1[1]+8*sig];
 const z=hi.map((h,j)=>Array.from({length:M},(_,i)=>lo[j]+(h-lo[j])*(i+0.5)/M));
 function one(y){
  const X=z[0].map(t=>2*Math.log(Math.sin(t))+4*logF(beta,t,a)+logF(beta,t,y));
  const Y=z[1].map(t=>2*Math.log(Math.sin(t))+5*logF(beta,t,a));
  const F=X.map((x,i)=>Y.map((y,j)=>x+y+logF(beta,z[0][i],z[1][j])));
  const max=Math.max(...F.map(r=>Math.max(...r))),p=F.map(r=>r.map(v=>Math.exp(v-max)));
  let tot=0,X1=0,Y1=0,XY=0,X2=0,Y2=0;
  const m=new Array(M).fill(0);
  for(let i=0;i<M;i++)for(let j=0;j<M;j++){
   const w=p[i][j],x=z[0][i],y=z[1][j];tot+=w;X1+=w*x;Y1+=w*y;XY+=w*x*y;X2+=w*x*x;Y2+=w*y*y;m[j]+=w;
  }
  return {m:[X1/tot,Y1/tot],c:[X2/tot-(X1/tot)**2,XY/tot-X1*Y1/tot**2,Y2/tot-(Y1/tot)**2],p:m.map(x=>x/tot)};
 }
 const u=one(a),v=one(b),tv=u.p.reduce((s,x,j)=>s+Math.abs(x-v.p[j]),0)/2;
 return {beta,tv,unchanged:u.m,moved:v.m,covarianceOver2beta:u.c.map(x=>x/(2*beta))};
}
const test=[0.002,0.00025,0.000025,0.000003125].map(quad);
const last=test.at(-1);
ck(test.every((v,i)=>!i||v.tv>test[i-1].tv)&&last.tv>0.999,"deep vertex response did not separate");
ck(last.moved.every((v,i)=>Math.abs(v-h1[i])<1e-5),"harmonic prediction");
ck(last.covarianceOver2beta.every((v,i)=>Math.abs(v-[Ldiag,Loff,Ldiag][i])<1e-5),"Dirichlet Gaussian covariance");
console.log({exactCubes:cubes,twoSiteConditionalNumerical:test});

// The compact endpoint kernel limit retains a nonfactorizable radial bond.
const radial=(r,s)=>Math.sqrt(pi)/4*Math.exp(-((r-s)**2)/4)*(-Math.expm1(-r*s))/(r*s);
const points=[[0.2,0.3],[0.5,1.7],[1.1,1.2],[2.2,1.3],[4,2],[6,2.2]];
function scaled(beta,r,s){
 const a=Math.sqrt(beta)*r,b=Math.sqrt(beta)*s;
 return beta**1.5 * Math.exp(beta)*Math.sqrt(pi/beta)/4 *
    Math.exp(logF(beta,a,b));
}
const radErrors=[0.002,0.0002,0.00002].map(beta=>Math.max(...points.map(([r,s])=>Math.abs(scaled(beta,r,s)/radial(r,s)-1))));
ck(radErrors.every((e,i)=>!i||e<radErrors[i-1])&&radErrors[2]<2e-4,"endpoint radial limit");
const det=radial(.5,.5)*radial(2,2)-radial(.5,2)*radial(2,.5);
ck(det>0,"endpoint kernel must not factor into one-site weights");
console.log({endpointKernelMaxRelativeChecks:radErrors,nonfactorizationMinor:det});
