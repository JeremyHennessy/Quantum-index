import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
for(let m=2;m<=16;m++)for(let j=0;j<30;j++){
 const z=Array.from({length:m},(_,i)=> (i+1)*(j+1)%13-6);
 const q=z.reduce((a,b)=>a+b,0)/m; const zz=z.map(x=>x-q),x=(j-10)/5;
 ok(Math.abs(zz.reduce((a,b)=>a+b,0))<2e-13);
 ok(Math.abs(zz.reduce((a,z)=>a+(x+z)**2,0)-m*x*x-zz.reduce((a,z)=>a+z*z,0))<1e-9);
}
for(const N of [8,16,32]){
 let s=Array(N).fill(0),e=s.slice();e[0]=1/6;
 for(let j=0;j<90;j++){s=s.map((x,i)=>x+e[i]);const old=e;e=old.map((_,i)=>(old[(i+1)%N]+old[(i+N-1)%N])/6);}
 for(let d=0;d<N;d++)ok(s[d]<=.25*(1/3)**Math.min(d,N-d)+1e-12);
}
console.log(k+' Gaussian decimation and harmonic Green checks passed');
