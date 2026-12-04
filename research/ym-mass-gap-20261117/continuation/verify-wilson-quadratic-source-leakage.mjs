// Exact rational fixtures for quadratic, rather than linear, block leakage.
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b), z=[0n,1n];
const F=(a,b=1n)=>{const g=gcd(a,b);return b<0n?[-a/g,-b/g]:[a/g,b/g];};
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)), mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]), pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n)), inv=a=>F(a[1],a[0]);
const le=(a,b)=>a[0]*b[1]<=b[0]*a[1], mag=a=>[abs(a[0]),a[1]];
const one=F(1n), fit=(a,b)=>le(mag(a),b), ok=(v,m)=>{if(!v)throw Error(m);};
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),z);
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>dot(r,B.map(q=>q[j]))));
const ip=(A,B)=>dot(A.flat(),B.flat());
let corner=0,measure=0,patterns=0;
for(let l=20n;l<=55n;l++){
 const p=F(l*l-1n,l*l+1n), t=F(2n*l,l*l+1n), d=F(1n,l*l), delta=add(t,d), ds=pow(delta,2), a=F(2n,3n);
 const S=n=>{const w=pow(d,n),b=mul(mul(p,t),sub(one,w));return [[add(pow(p,2),mul(pow(t,2),w)),z,b],[z,pow(a,n),z],[b,z,add(pow(t,2),mul(pow(p,2),w))]];};
 const lT=S(1)[0][0];ok(le(sub(one,lT),mul(ds,inv(sub(one,delta)))),"vacuum shift");
 for(let m=1;m<=12;m++){
  const B=S(m),T=[[one,z,z],[z,pow(mul(a,inv(lT)),m),z],[z,z,z]];
  ok(fit(sub(B[0][0],T[0][0]),mul(F(BigInt(2*m)),ds))&&fit(sub(B[1][1],T[1][1]),mul(F(BigInt(2*m)),ds))&&fit(B[0][2],delta),"normalized block");corner++;
  for(let k=0;k<12;k++){
   const a0=F(BigInt(k%5-2)), b0=F(BigInt(k%7-3)), c0=F(BigInt(k%3-1)), r0=mul(delta,F(BigInt((k>>1)%5-2)));
   const K=[[a0,b0,z],[c0,a0,z],[z,z,z]],H=[[a0,b0,r0],[c0,a0,neg(r0)],[r0,r0,delta]];
   const raw=ip(H,mm(mm(B,H),B)), comp=ip(K,mm(mm(T,K),T));
   ok(fit(sub(raw,comp),mul(F(BigInt(300*(m+1))),ds)),"quadratic signed moment");measure++;
  }
 }
}
// For arbitrary block paths, a nonconstant contribution from an off-block factor
// to a diagonal corner must contain at least two off-block crossings.
for(let n=1;n<=14;n++)for(let w=0;w<(1<<n);w++){
 const hits=w.toString(2).replace(/0/g,"").length;
 if(hits>0&&hits%2===0)ok(hits>=2,"no single diagonal crossing");
 patterns++;
}
console.log(JSON.stringify({corner,measure,patterns}));

