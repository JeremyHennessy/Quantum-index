import assert from 'node:assert/strict';

let exact=0, numeric=0;
const eq=(u,v)=>{assert.equal(u,v);exact++;};
const check=b=>{assert.ok(b);numeric++;};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
const pow=(x,k)=>x**BigInt(k);
const D=10000000000000n;
let previous;
const rows=[];
for(const N of [4,8,12,16,24,32,48,64,96]){
  const J=Array.from({length:N+1},(_,j)=>BigInt(Math.round(Number(D)*Math.cos(j*Math.PI/N))));
  const gap=D-J[1], x=16n*D-gap, arr=J.map(z=>16n*z);
  const nums=[], dens=[];
  for(let j=0;j<=N;j++){
    let a=1n,b=1n;
    for(let k=0;k<=N;k++)if(k!==j){a*=x-arr[k];b*=arr[j]-arr[k];}
    const g=gcd(a,b)*(b<0n?-1n:1n);nums.push(a/g);dens.push(b/g);
  }
  const c=dens.reduce((a,b)=>a*b/gcd(a,b),1n), C=nums.map((a,j)=>-a*(c/dens[j]));C.push(c);
  const xall=[...arr,x], B=160n*D, rr=xall.map(y=>64n*D-gap+y);
  const tv=C.reduce((a,b)=>a+abs(b),0n);
  eq(C.reduce((a,b)=>a+b,0n),0n);
  eq(C.filter(a=>a>0n).reduce((a,b)=>a+b,0n)*2n,tv);
  eq(c*100n>22n*tv,true);
  const am=Array.from({length:2*N+7},(_,k)=>rr.reduce((v,r,j)=>v+C[j]*pow(r,k),0n));
  for(let k=0;k<=N;k++){eq(am[k],0n);eq(xall.reduce((v,r,j)=>v+C[j]*pow(r,k),0n),0n);}
  // Each denominator is B^k. Bohr replicas use the same exact underlying moment.
  for(const M of [N+2,N+7,2*N+8])for(let k=0;k<=M-2;k++){
    const j=M-2-k;
    const u=am[k]*pow(B,j)+am[j]*pow(B,k);
    if(M<=N+2||(k<=N&&j<=N))eq(u,0n);
    const v=(k>N?pow(B/2n,k)*pow(B,j):0n)+(j>N?pow(B/2n,j)*pow(B,k):0n);
    eq(abs(u)<=tv*v,true);
  }
  const q=Math.log(2), s=r=>Math.log(Number(B)/Number(r))**2-q*q;
  const star=s(rr.at(-1)), delta=4*star/3;
  let hits=0;for(const r of rr)if(s(r)>=delta/2&&s(r)<=delta)hits++;
  eq(hits,1);
  if(previous)check(star<previous);previous=star;
  check(N*N*delta>.2 && N*N*delta<.28);
  // Analytic Lobatto separation bound checked independently, without exact rational motions.
  const a=1-Math.cos(Math.PI/N);let R=0;
  for(let j=1;j<=N;j++)R+=(j===N?1:2)*(a/16)/(1-Math.cos(j*Math.PI/N)-a/16);
  check(R<Math.PI**4/180);
  rows.push({N, delta, weight:Number(c*1000000n/tv)/1e6});
}
// Untruncated analytic full-period mixed one-particle factor vs direct finite
// occupation sums; only the comparator is run, not Wilson.
for(const M of [3,4,9,16,35])for(const s of [.008,.03,.3,.8]){
  const q=Math.log(2),w=Math.sqrt(q*q+s),r=Math.exp(-w);
  for(let lag=1;lag<M;lag++){
    let z=0,g=0;
    for(let n=0;n<100;n++){
      z+=r**(M*n);
      g+=(n+1)*r**(M*n)*(r**lag+r**(M-lag))*3*q*q*s/(2*w);
    }
    const expected=(r**lag+r**(M-lag))/(1-r**M)*3*q*q*s/(2*w);
    check(Math.abs(g/z-expected)<1e-13);
  }
}
console.log(JSON.stringify({exact,numeric,rows}));
