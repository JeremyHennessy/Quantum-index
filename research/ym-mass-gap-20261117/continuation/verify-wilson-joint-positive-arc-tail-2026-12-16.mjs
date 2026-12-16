import assert from 'node:assert/strict';
let checks=0;const ok=(x)=>{assert.ok(x);checks++};
const fac=n=>{let a=1;for(let j=2;j<=n;j++)a*=j;return a};
for(let a=0;a<=16;a++)for(let b=0;b<=16;b++)for(let c=0;c<=12;c++){
 const words=fac(a+b+c)/(fac(a)*fac(b)*fac(c));
 ok(Math.abs(words/fac(a+b+c)*fac(a)*fac(b)*fac(c)-1)<1e-14);
}
for(let M=1;M<12;M++)for(let n=M;n<=M+5;n++)for(let steps=0;steps<=12;steps++){
 let nGood=0,nBad=0;const walk=(i,k,lo)=>{if(i===steps){if(k===n){if(lo<M)nBad++;else nGood++;}return}walk(i+1,k+1,lo);if(k)walk(i+1,k-1,Math.min(lo,k-1));};walk(0,n,n);
 if(steps<2*(n-M+1))ok(nBad===0);
 const h=steps/2;const reflected=steps%2||h<=n?0:fac(steps)/(fac(h+n+1)*fac(h-n-1));
 ok(nGood+nBad===(steps%2?0:Math.round(fac(steps)/fac(h)**2-reflected)));
}
const cho=(n,k)=>fac(n)/fac(k)/fac(n-k);
for(let n=2;n<=14;n++)for(let i=1;i<=12;i++)for(let j=i+1;j<15;j++){
 const q=i/16,f=j/16,k=Math.ceil(n*f);
 const tail=Array.from({length:n-k+1},(_,a)=>a+k).reduce((x,u)=>x+cho(n,u)*q**u*(1-q)**(n-u),0);
 const kl=f*Math.log(f/q)+(1-f)*Math.log((1-f)/(1-q));ok(tail<=Math.exp(-n*kl)*(1+1e-12));
}
for(let n=1;n<=80;n++)for(let j=0;j<=12;j++){
 const t=j/12; const x=Math.sqrt(n)+2;
 const b=Math.log(1+x*Math.expm1(t));
 ok(b<=x*t+1e-12);
}
console.log(checks+' independent path, simplex and probability assertions');
