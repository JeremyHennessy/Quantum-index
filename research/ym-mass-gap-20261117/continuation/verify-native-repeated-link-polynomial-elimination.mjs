import assert from 'node:assert/strict';
const factorial=n=>n<2?1:n*factorial(n-1);
const choose=(n,k)=>factorial(n)/(factorial(k)*factorial(n-k));
function derivatives(t,K){
 const Z=[];
 for(let j=0;j<=K;j++){
  let x=1/(4**j*factorial(j+1)),sum=x;
  for(let r=0;r<160;r++){x*=t/(4*(r+1)*(r+j+2));sum+=x;}
  Z.push(sum);
 }
 const L=[Math.log(Z[0])];
 for(let j=1;j<=K;j++)L[j]=(Z[j]-L.slice(1).reduce((s,x,k)=>s+choose(j-1,k)*x*Z[j-k-1],0))/Z[0];
 return L;
}
function law(z,K){
 const L=derivatives(z.reduce((s,x)=>s+x*x,0),K), cm=new Map(), mm=new Map();
 function cum(w,j=0){
  if(!w.length)return L[j];
  const a=w[0],rest=w.slice(1);
  return 2*z[a]*cum(rest,j+1)+rest.reduce((s,b,i)=>s+(a===b?2*cum(rest.filter((_,k)=>k!==i),j+1):0),0);
 }
 return function moment(a){
  if(!a.length)return 1;
  const k=a.slice().sort().join('');
  if(mm.has(k))return mm.get(k);
  let out=0;const w=a.slice(1);
  for(let m=0;m<2**w.length;m++){
   const block=[a[0],...w.filter((_,j)=>m>>j&1)],rem=w.filter((_,j)=>!(m>>j&1)),bk=block.slice().sort().join('');
   if(!cm.has(bk))cm.set(bk,cum(block));
   out+=cm.get(bk)*moment(rem);
  }
  mm.set(k,out);return out;
 };
}
let identities=0,radial=0,poles=0;
const haar=indices=>{
 const counts=[0,1,2,3].map(i=>indices.filter(j=>i===j).length);
 if(counts.some(n=>n%2))return 0;
 let a=1,b=1;
 for(const n of counts)for(let j=1;j<n;j+=2)a*=j;
 for(let j=0;j<indices.length/2;j++)b*=4+2*j;
 return a/b;
};
const words=Array.from({length:6},(_,i)=>i).reduce((all,k)=>all.concat(all.filter(w=>w.length===k).flatMap(w=>[0,1,2,3].map(j=>[...w,j]))),[[]]);
const uniform=law([0,0,0,0],6);
for(const w of words){assert(Math.abs(uniform(w)-haar(w))<1e-13);++identities;}
for(const v of [0,.01,.3,1,3,6,12,24]){
 const mu=law([v,0,0,0],6), mr=law([v/2,v/2,v/2,v/2],6);
 for(let n=0;n<=4;n++)for(const moment of [mu,mr]){
  const w=Array(n).fill(0),s=[0,1,2,3].reduce((a,i)=>a+moment([...w,i,i]),0);
  assert(Math.abs(s-moment(w))<1e-8);++radial;
 }
 const weights=Array.from({length:4096},(_,i)=>{
  const th=Math.PI*(i+.5)/4096;return [Math.cos(th),Math.sin(th)**2*Math.exp(v*(Math.cos(th)-1))];
 }),Z=weights.reduce((s,[,w])=>s+w,0);
 for(let n=0;n<=6;n++){
  const r=weights.reduce((s,[x,w])=>s+w*x**n,0)/Z;
  assert(Math.abs(r-mu(Array(n).fill(0)))<1e-8);++radial;
 }
}
for(const lambda of [14,40,200])for(const B of [1,36,1000,3600])for(let D=4;D<=36;D+=4)for(let i=0;i<=16;i++){
 const rho=(Math.sqrt(lambda+B)-Math.sqrt(lambda))/(Math.sqrt(lambda+B)+Math.sqrt(lambda));
 const t=B*i/16,x=2*t/B-1,kernel=Math.acos(x),P=(1+2*Array.from({length:D},(_,j)=>(-rho)**(j+1)*Math.cos((j+1)*kernel)).reduce((a,b)=>a+b,0))/Math.sqrt(lambda*(lambda+B));
 for(let r=1;r<=6;r++){
  assert(Math.abs(P**r-(lambda+t)**(-r))<=r*2**(r-1)*rho**D/lambda**r+1e-14);
  ++poles;
 }
}
console.log({identities,radial,poles});
