import assert from 'node:assert/strict';
const logs=[0];for(let i=1;i<=600;i++)logs.push(logs[i-1]+Math.log(i));
function lc(n,b){
 const v=n+1,l=Math.log(b/2),a=[];
 for(let j=0;j<300;j++)a.push((2*j+v)*l-logs[j]-logs[j+v]);
 const x=Math.max(...a);
 return Math.log(2)-b-Math.log(b)+x+Math.log(a.reduce((s,f)=>s+Math.exp(f-x),0));
}
let count=0,maxSym=0,maxAnti=0;
for(const b of [1,2,4,8,16,32,64,128,160]){
 const c=Array.from({length:133},(_,n)=>lc(n,b)),cp=Array.from({length:133},(_,n)=>lc(n,1.3*b));
 for(let n=0;n<=128;n++)for(let d=-4;d<=4;d++){
  const m=n+d;if(m<0||m>132)continue;const x=(c[n]-c[m])/2;
  if(n===m)assert.ok(x===0);
  const rw=Math.exp((c[n]+c[m]-cp[n]-cp[m])/2);
  const sym=2*Math.sinh(x/2)**2*rw*b,anti=Math.abs(Math.sinh(x))*rw*Math.sqrt(b);
  assert.ok(sym<=60&&anti<=40);
  maxSym=Math.max(maxSym,sym);maxAnti=Math.max(maxAnti,anti);count++;
 }
}
console.log(JSON.stringify({count,maxSym,maxAnti}));