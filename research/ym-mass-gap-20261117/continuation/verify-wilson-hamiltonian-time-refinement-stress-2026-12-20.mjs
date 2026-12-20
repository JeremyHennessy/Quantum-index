import assert from 'node:assert/strict';
let n=0;const ck=v=>{assert(v);n++},Q=10n**75n;
function I(n,x){
 let a=Q*x**BigInt(n),d=2n**BigInt(n);for(let j=2;j<=n;j++)d*=BigInt(j);
 let lo=0n,hi=0n;
 for(let k=0;k<=96;k++){
  lo+=a/d;hi+=(a+d-1n)/d;
  a*=x*x;d*=4n*BigInt(k+1)*BigInt(k+n+1);
 }
 ck(2n*x*x<4n*98n*BigInt(n+98));
 return [lo,hi+(2n*a+d-1n)/d];
}
for(let b=1;b<=16;b++){
 const x=BigInt(b),v=Array.from({length:26},(_,j)=>I(j,x));
 for(let j=1;j<=24;j++){
  const a=v[j+1][1],d=v[j][0];
  ck(d>0n&&a<d);
  ck(x*(d*d-a*a)>BigInt(2*j+1)*a*d);
 }
}
ck(16383n>8192n);
for(let d=1;d<=64;d++)for(let a=d;a<=4*d;a++){
 const m=Math.ceil(16*a/d);
 ck(d*(2*m+1)<=35*a);
 ck(d*(2*m-1)<=33*a);
}
console.log(n+' exact checks');
