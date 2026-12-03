import assert from 'node:assert/strict';
const E=(x,k)=>{let a=1,s=1;for(let j=1;j<=k;j++){a*=x/j;s+=a;}return s;};
let n=0;
for(const l of [.5,1,2,5,10,30,60])for(let j=0;j<=64;j++){
 const x=-1+j/32,k=Math.ceil(6*l)+18,a=E(l*(1+x),k)*Math.exp(-l*(1+x)),m=k+1,t=Math.exp(m-2*l+m*Math.log(2*l/m));
 assert.ok(a<=1+1e-12&&a>=1-t-1e-12);n++;
 const b=.2+.012*(j%13),g=E(l*(1+b),k)*Math.exp(-l*(1+b)),q=(a+g)/2;
 assert.ok(a/q>=1-t-1e-12&&a/q<=1/(1-t)+1e-12);n++;
}
console.log(n+" positive kernel normalization and endpoint-ratio checks passed");
