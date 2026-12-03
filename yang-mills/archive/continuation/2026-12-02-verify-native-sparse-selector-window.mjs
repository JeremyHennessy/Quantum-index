import assert from "node:assert/strict";
let checks=0;
const ok=x=>{assert.ok(x);checks++;};
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
function convolve(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
for(const L of [3,5,7,11,19])for(const J of [4,5,7,12]) {
 let w=[1];for(let j=0;j<J;j++)w=convolve(w,Array(L).fill(1/L));
 const H=(J+3)*L, p=Math.max(...w,1/(2*H+1));
 for(const route of perms([0,1,2,3]))for(let d=0;d<4;d++){
  const at=route.indexOf(d);
  ok(Math.max(...w)**(3-at)/(2*H+1)**at<=p**3+1e-14);
 }
 // Dependency erosion and forward-impact envelopes in integer fine-grid units.
 const h=[H,2*H,3*H,H], reach=h.reduce((a,x)=>a+x,0);let safe=3*reach+2, active=2;
 for(const step of h){safe-=step;active+=step;ok(active<=safe);}
}
for(const z of [60,90,120,180,240,480])for(const k of [1,2,3]) {
 const length=Math.exp(Math.sqrt(z)*k), logL=Math.log(length);
 const J=Math.sqrt(logL)/2+5;
 if(logL>12)ok(2.5*Math.log(J)<logL);
}
console.log(checks+" weighted route and padded-window checks");
