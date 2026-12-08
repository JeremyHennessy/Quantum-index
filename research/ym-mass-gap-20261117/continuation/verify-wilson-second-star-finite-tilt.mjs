let checks=0;function ok(c){if(!c)throw Error("assertion "+checks);checks++}
const cases=[[1,1,1],[1,13,2048],[2048,2,1],[1,1,4096]];
const dot=(p,a)=>p.reduce((s,x,i)=>s+x*a[i],0n);
const sq=(a)=>a.map(x=>x*x);
let signReversal=false;
for(const pp of cases)for(const w0 of [1,2,19,100])for(const v0 of [1,6,31,111])
for(const w1 of [1,13,1000])for(const v1 of [1,15,1001]){
 const p=pp.map(BigInt),w=[w0,w1,7].map(BigInt),v=[v0,v1,5].map(BigInt),t=p.reduce((a,b)=>a+b,0n);
 const z=dot(p,w),d=dot(p,v),dif=w.map((x,i)=>x-v[i]),D=dot(p,sq(dif));
 const rn=w.map((x,i)=>x*d-v[i]*z),R=dot(p,sq(rn)),V=dot(p,sq(v));
 ok((z-d)**2n<=t*D);
 // Squared two-term triangle inequality: ||w/z-v/d||² <= twice sum of squared terms.
 ok(R<=2n*(d*d*D+(z-d)**2n*V));
 for(const Q of [[1n,-3n,2n],[3n,-1n,1n]]){
  const N=dot(p,rn.map((x,i)=>x*Q[i]));
  ok(N*N<=R*dot(p,sq(Q))); // separate Cauchy check, no independence
  if(N*dot(p,dif.map((x,i)=>x*Q[i]))<0n)signReversal=true;
 }
}
ok(signReversal);
console.log(checks+" exact assertions");
