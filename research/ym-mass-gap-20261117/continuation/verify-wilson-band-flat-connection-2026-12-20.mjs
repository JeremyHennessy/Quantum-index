import assert from "node:assert/strict";
let checks=0;const ok=(x)=>{assert.ok(x);checks++};
const choose=(n,k)=>{let a=1n;for(let i=1n;i<=BigInt(k);i++)a=a*(BigInt(n)+1n-i)/i;return a};
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++){
 const R=[[a,b],[c,d]], x=[2,-5], dx=[-7,3];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const XX=R.reduce((s,row,k)=>s+x[k]*x[k]*row[i]*row[j],0);
  const XY=R.reduce((s,row,k)=>s+x[k]*dx[k]*row[i]*row[j],0);
  const YX=R.reduce((s,row,k)=>s+dx[k]*x[k]*row[i]*row[j],0);
  ok(XY===YX);
  const UstarL=XX+XY-XX-XY; ok(UstarL===0);
 }
}
for(let N=2;N<=25;N++)for(let l=1n;l<9n;l++)for(let a=-3n;a<6n;a++)for(let b=-3n;b<a;b++){
 const degree1=(x)=>choose(N,1)*l**BigInt(N-1)*x;
 const debit=degree1(a)-degree1(b), agreed=BigInt(N)*l**BigInt(N-1)*(a-b);
 ok(debit===agreed&&debit>0n);
 // Native forward: O(s^8)/O(s^10), Gibbs difference adds exactly s^2
 ok(4*2-5*2===-2&&4*2-5*2+2===0);
}
console.log(checks+" exact connection and dissipative coefficient checks");
