import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++};
function moments(k){
 let f=1,s=1,d=0,d2=0;
 if(!k)return [0,0,1/4];
 for(let j=1;j<420;j++){
  f*=k*k/(4*j*(j+1));s+=f;d+=f*(2*j/k);d2+=f*(2*j*(2*j-1)/(k*k));
  if(j>k&&f<1e-18*s)break;
 }
 return [Math.log(s),d/s,Math.max(0,d2/s-(d/s)**2)];
}
for(let k=0;k<=150;k++){
 const [z,m,v]=moments(k);
 ok(v<=8/(1+k)**2);
 for(const q of [0,1,4,15,40,80,150]){
  const zb=moments(q)[0],mid=moments((k+q)/2)[0];
  const debit=(z+zb)/2-mid;
  ok(debit>=-1e-11 && debit<=(k-q)**2/(1+Math.min(k,q))**2+1e-11);
  for(const theta of [0,.01,.4,1.6,3.1]){
   const zRot=moments(Math.sqrt((k-q)**2+4*k*q*Math.cos(theta/2)**2)/2)[0];
   ok(mid>=zRot-1e-11);
   if(q===k){const d=k*m*(1-Math.cos(theta));ok(2*(1-Math.exp(zRot-z))<=d+1e-11);}
  }
 }
}
// Discrete Haar product control: rotation of one bit selected by another preserves counting measure; self-selection collapses it.
for(let n=2;n<=9;n++){
 const X=Array.from({length:1<<n},(_,i)=>i);
 const f=i=>i^((i>>1)&1);
 ok(new Set(X.map(f)).size===X.length);
 ok(new Set(X.map(i=>i&~1)).size===X.length/2);
}
console.log(JSON.stringify({checks}));