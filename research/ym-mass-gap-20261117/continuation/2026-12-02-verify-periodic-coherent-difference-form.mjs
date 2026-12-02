import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
for(const N of [4,8,22,101])for(const a of [.001,.1,1])for(const d of [0,1e-8,.01,1,10]){
 const q=Math.exp(-a*d);
 const w=(1+q**N),u=q+q**(N-1);
 const alpha=(1-q)*(1-q**(N-1))/w;
 ok(Math.abs(w*alpha-(w-u))<1e-13);
 ok(alpha<=a*d*Math.min(1,(N-1)*a*d)+1e-13);
}
for(const b of [.01,.42,.95])for(const N of [4,20,64]){
 const q=(1-b)/(1+b),z=1+q**N,wp=1/z,wm=q**N/z;
 for(const f of [-2,0,.1,8]){
  const x=Math.sqrt(wm),y=-Math.sqrt(wp);
  ok(Math.abs(x*Math.sqrt(wp)*f+y*Math.sqrt(wm)*f)<1e-13);
 }
}
console.log(k+' thermal difference and invisible representative checks passed');
