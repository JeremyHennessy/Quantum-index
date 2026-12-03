import assert from 'node:assert/strict';
let checks=0;
for(let N=2;N<=40;N++)for(let j=0;j<=40;j++){
 const x=j/(80*N),u=Math.exp(x),w=Math.exp(-x);
 const byProduct=(u+w)/(2*N)*Array.from({length:N},(_,k)=>u**k*w**(N-1-k)).reduce((a,b)=>a+b,0);
 const G=x===0?1:Math.cosh(x)*Math.sinh(N*x)/(N*Math.sinh(x));
 assert.ok(Math.abs(byProduct-G)<1e-12&&G>=1-1e-12&&G<=Math.cosh(.5)**2);checks++;
}
for(let N=2;N<=32;N++)for(let k=0;k<=N;k++){
 const E=.29,a=.05, l=Math.exp(-a*E);
 let direct=0,den=0;
 for(let s=0;s<8;s++){
   const q=s.toString(2).replaceAll('0','').length;den+=l**(N*q);
   for(let i=0;i<3;i++){
    const r=(s^(1<<i)).toString(2).replaceAll('0','').length;
    direct+=l**((N-k)*q+k*r)/3;
   }
 }
 const model=(l**k+l**(N-k))/(1+l**N);
 assert.ok(Math.abs(direct/den-model)<1e-12);checks++;
}
// Dyadic analytic comparator: weights s^7/j with energy s=2^-j.
let ward=0,strong=0;
for(let j=1;j<=500;j++){
 const s=2**(-j);ward+=s/j;strong+=1/j;
 assert.ok(ward<1&&strong>=Math.log(j+1)-1e-12);checks++;
}
console.log(checks);
