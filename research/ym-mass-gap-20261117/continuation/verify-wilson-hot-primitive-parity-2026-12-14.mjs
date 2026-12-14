// Reproduce with: node verify-wilson-hot-primitive-parity-2026-12-14.mjs
// Finite checks for the kernel derivative / cut split; they do not prove Gibbs estimates.
function check(b,s){if(!b)throw Error(s)}
const grids=[0,.0005,.01,.1,.5,1,3,10,30,100,300,1000],Ts=[1,2,4,8,16,32,64];
let kernels=0, slopes=0, support=0, moment=0;
function kernel(x){ // integral_0^1(1-v) exp(ixv) dv
  if(Math.abs(x)<.1){let out=[.5,0],p=[1,0];for(let k=1;k<=24;k++){p=[-p[1]*x/k,p[0]*x/k];out[0]+=p[0]/((k+1)*(k+2));out[1]+=p[1]/((k+1)*(k+2))}return out}
  return [(1-Math.cos(x))/(x*x),(x-Math.sin(x))/(x*x)]
}
function deriv(x){
  if(Math.abs(x)<.1){let out=[0,1/6],p=[1,0];for(let k=1;k<=24;k++){p=[-p[1]*x/k,p[0]*x/k];out[0]-=p[1]/((k+2)*(k+3));out[1]+=p[0]/((k+2)*(k+3))}return out}
  return [Math.sin(x)/(x*x)-2*(1-Math.cos(x))/(x*x*x),(1-Math.cos(x))/(x*x)-2*(x-Math.sin(x))/(x*x*x)]
}
for(const T of Ts)for(const x of grids)for(const sign of [-1,1]){
 const y=sign*x,k=kernel(y),d=deriv(y),h=1e-5;
 check(T*Math.hypot(...k)<=Math.min(T/2,y?3*T/Math.abs(y):Infinity)+1e-10,"kernel");
 check(T*T*Math.hypot(...d)<=Math.min(T*T/6,y?2*T*T/Math.abs(y):Infinity)+1e-8,"slope");
 const l=kernel(y-h),r=kernel(y+h);check(Math.hypot((r[0]-l[0])/(2*h)-d[0],(r[1]-l[1])/(2*h)-d[1])<3e-7,"independent finite difference"); kernels++;slopes++;
}
for(const T of Ts){
 let J0=0,J1=0;
 for(let i=0;i<20000;i++){
   const y=T*(i+.5)/20000, k=kernel(y),d=deriv(y);
   J0+=T*T*(k[0]**2+k[1]**2)/20000;J1+=T**4*(d[0]**2+d[1]**2)/20000;
 }
 check(J0<10*T&&J1<10*T**3,"uniform probe moment");
 for(const a of [0,.00001,.001,.1,.9])for(const z of [0,.000001,.001,.1,1]){
   const m=Math.max(a,Math.sqrt(z));if(!m)continue;const t=1/m;
   check(t**(-.5)+a*Math.sqrt(t)+z*t**1.5<=3*(Math.sqrt(a)+z**.25)+1e-13,"balance");moment++;
 }
}
const id=v=>v.join(","),plus=(v,w)=>v.map((n,i)=>n+w[i]),e=[[1,0,0],[0,1,0],[0,0,1]];
function face(v,i,j){return new Set([[v,i],[plus(v,e[i]),j],[plus(v,e[j]),i],[v,j]].map(([x,l])=>id(x)+":"+l))}
const qs=[];
for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)qs.push(face([x,y,z],i,j));
for(const p of qs)for(const q of qs){
 if(![...p].some(k=>q.has(k)))continue;
 const d=[...p,...q].filter(k=>!(p.has(k)&&q.has(k)));
 check((d.length===0)===(p===q),"only equal faces have trivial parity");
 if(d.length){const s=new Map(d.map(k=>[k,1]));const m=()=>[...s.values()].reduce((r,w)=>r*w,1);check(m()===1,"parity start");s.set(d[0],-1);check(m()===-1,"single sign test")}
 support++;
}
// Self term is already nonconstant in the aligned four-edge circle restriction.
// F(t)=cos(theta+lambda*t), face magnetic force gives 8*sin(theta)*t*sin(theta+lambda*t)
// up to the global sign convention for V and Y; at lambda=0 integrate t(1-t/T).
for(const T of Ts)for(const a of [0,.2,.7,1.5]){
 const n=1000;let numeric=0;
 for(let i=0;i<n;i++){const t=T*(i+.5)/n;numeric+=8*Math.sin(a)**2*t*(1-t/T)*T/n}
 const exact=8*Math.sin(a)**2*T*T/6;
 check(Math.abs(numeric-exact)<1e-6*Math.max(1,exact),"abelian diagonal check")
}
console.log(JSON.stringify({kernelChecks:kernels,slopeChecks:slopes,frequencyBalanceChecks:moment,exactCenterSupportChecks:support,alignedDiagonalChecks:28}));
