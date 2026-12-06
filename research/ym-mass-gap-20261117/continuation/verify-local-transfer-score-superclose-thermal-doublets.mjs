import assert from "node:assert/strict";
let checks=0;
const near=(a,b,t=2e-11)=>{checks++;assert.ok(Math.abs(a-b)<=t*Math.max(Math.abs(a),Math.abs(b),1e-280),[a,b]);};
const check=x=>{checks++;assert.ok(x);};
const sc=x=>x===0?1:Math.sinh(x)/x;
const delta=n=>2**(-n*n);
function energy(seq,J){
 let e=0;
 for(let i=0;i<seq.length;i++){
   const k=seq[i];
   if(k)e+=Math.ceil(k/2)+1+(k%2?-1:1)*delta(Math.ceil(k/2))/2;
   if(i)e+=J*Number(Boolean(k)!==Boolean(seq[i-1]));
 }
 return e;
}
function states(L,d){
 const out=[], a=Array(L).fill(0);
 const rec=i=>{if(i===L){out.push(a.slice());return;}for(let k=0;k<d;k++){a[i]=k;rec(i+1);}};
 rec(0);return out;
}
for(const L of [1,2,3,4])for(const M of [1,2,3])for(const J of [0,1/8,1/4])for(const P of [0.75,1.75]){
 const S=states(L,2*M+1),Es=S.map(x=>energy(x,J)),Z=Es.reduce((s,x)=>s+Math.exp(-P*x),0);
 check(Math.min(...Es.slice(1))>=1.75);
 for(let loc=0;loc<L;loc++){
  const step=(2*M+1)**(L-loc-1), D=Number(loc>0)+Number(loc<L-1), ext=new Map();
  for(let i=0;i<S.length;i++){
    const a=S[i], shifted=a[loc], z=i-shifted*step;
    if(!ext.has(z))ext.set(z,0);
    ext.set(z,ext.get(z)+Math.exp(-P*Es[i])/Z);
  }
  for(const r of [1,2])for(const a of [0.25,1])for(let n=1;n<=M;n++){
   const gap=delta(n), forward=2*n-1, backward=2*n;
   let matrix=0,conditional=0;
   for(const [i,eprob] of ext){
    const s=S[i], hot=Number(loc>0&&s[loc-1]!==0)+Number(loc<L-1&&s[loc+1]!==0),h=J*(D-2*hot);
    const e0=Es[i+forward*step],e1=Es[i+backward*step];
    near(e1-e0,gap);
    // Stable divided difference, evaluated both parities.
    const dT=Math.exp(-a*e0)*Math.expm1(-a*(e1-e0))/(e1-e0)*gap**r;
    const score=dT/(-a*Math.exp(-a*(e0+e1)/2));
    near(score,gap**r*sc(a*gap/2));
    matrix+=Math.exp(-P*(e0+e1)/2)*score**2/Z;
    let zi=1;
    for(let k=1;k<=M;k++)zi+=2*Math.exp(-P*(k+1+h))*Math.cosh(P*delta(k)/2);
    conditional+=eprob*Math.exp(-P*(n+1+h))*gap**(2*r)*sc(a*gap/2)**2/zi;
   }
   near(matrix,conditional);
   const base=Math.exp(-P*(n+1))*gap**(2*r);
   check(matrix<=base*Math.exp(P*D*J)*sc(a*gap/2)**2*(1+1e-12));
  }
 }
}
// Exact integer log-base-two checks on rates: compare dyadic exponents, no exp/underflow.
for(const r of [1,2])for(const q of [0,1,2,3,4,5,6])for(let n=2n;n<=90n;n++){
 const Q=BigInt(q-2*r), center=n+1n, P=3n;
 const log2term=Q*n*n-P*center;
 if(Q<=0n)check(log2term<=-P*center);
 if(Q>0n&&n>=10n)check(log2term>0n);
 if(Q>0n){
  const fast=(Q+1n)*n,slow=(Q-1n)*n;
  check(Q*n*n-fast*center<=-n*n);
  if(n>=8n)check(Q*n*n-slow*center>0n);
  const edge=Q*n;
  check(2n*Q*n*n-edge*(2n*center-1n)===-edge);
 }
}
console.log(JSON.stringify({checks}));
