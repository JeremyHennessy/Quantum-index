import assert from 'node:assert/strict';
let checks=0; const ok=(x)=>{assert.ok(x);checks++};
const fact=n=>{let x=1;for(let i=2;i<=n;i++)x*=i;return x};
for(let n=1;n<=12;n++)for(let r=0;r<=10;r++){
 for(let bits=0;bits<(1<<r);bits++){
  let v=n,lo=v;for(let j=0;j<r;j++){v+=(bits>>j&1)?1:-1;lo=Math.min(lo,v)}
  if(v===n&&lo>=0)ok(lo>=n-Math.floor(r/2));
 }}
for(const x of [.05,.3,1,2,5,9,14])for(let r=1;r<=28;r++){
 let tail=0;for(let k=r;k<130;k++)tail+=x**k/fact(k);
 ok(tail<=Math.exp(x)*x**r/fact(r)*(1+1e-12));
}
const char=(n,t)=>{let a=1,b=2*Math.cos(t);if(!n)return a;for(let k=2;k<=n;k++)[a,b]=[b,2*Math.cos(t)*b-a];return b};
for(let n=0;n<=50;n++)for(let i=0;i<=25;i++)for(let j=0;j<=25;j++){
 let a=char(n,Math.PI*i/25),b=char(n,Math.PI*j/25);
 ok(Math.abs(a*b)<=(n+1)**2*(1+1e-10));
}
for(let i=1;i<=20;i++)for(let j=1;j<=20;j++)for(let k=0;k<=20;k++){
 // H and the two rank-one cuts need not commute, in the energy basis.
 const x=i/5,y=j/11,z=k/20,u=Math.cos(x)**2,v=Math.sin(y)**2,
 L=Math.exp(-i/3),B=1+(j%6)/3;
 const zt=1+L**B, p=(u+(1-u)*L**B)/zt, q=(v+(1-v)*L**B)/zt;
 const h=(u+(1-u)*L**(z*B))*(v+(1-v)*L**((1-z)*B))/zt;
 ok(h<=p**z*q**(1-z)*(1+1e-13));
}
console.log(checks+' checks passed');
