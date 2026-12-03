import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
for(const q of [.2,.4,.65,.95])for(let b=4;b<=25;b++){
 const S=[(1+q**b)/2,(1-q**b)/2];
 const A=[(1+q**(b+1))/2,(1-q**(b+1))/2];
 const f=A.map((x,i)=>x/S[i]);
 ok(f[1]+1e-14>=f[0]);
 ok(Math.abs(f[1]-f[0]-(2*q**b*(1-q)/(1-q**(2*b))))<1e-10);
}
for(let m=1;m<=30;m++){
 const x=Array.from({length:m+1},(_,i)=>i/7-.2);
 const sum=x.reduce((a,b)=>a+b,0),y=x.map(a=>sum-a),s=y.reduce((a,b)=>a+b,0);
 for(let i=0;i<x.length;i++)ok(Math.abs(s/m-y[i]-x[i])<1e-12);
}
console.log(k+' balanced-pair and common-generator checks passed');
