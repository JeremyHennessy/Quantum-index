import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++};
const dot=(a,b)=>a.reduce((z,v,i)=>z+v*b[i],0);
const add=(a,b,t=1)=>a.map((v,i)=>v+t*b[i]);
const norm=(a)=>Math.sqrt(dot(a,a));
const scale=(a,k)=>a.map(v=>v*k);
const approx=(a,b)=>ok(Math.abs(a-b)<1e-10*Math.max(1,Math.abs(a),Math.abs(b)));
const mul=([w,x,y,z],[v,a,b,c])=>[w*v-x*a-y*b-z*c,w*a+x*v+y*c-z*b,w*b-x*c+y*v+z*a,w*c+x*b-y*a+z*v];
function Z(k){
 let sum=1,term=1;
 for(let j=1;j<250;j++){term*=k*k/(4*j*(j+1));sum+=term;if(term<sum*1e-17)break}
 return sum;
}
for(let i=1;i<130;i++){
 const c=[i%11-5,i%13-6,i%17-8,i%23-11].map((v,j)=>v/(j+2));
 const axis=[i%3+1,i%7-3,i%5-2],u=[0,...scale(axis,1/norm(axis))],dc=mul(u,c),k=norm(c);
 approx(dot(c,dc),0);approx(norm(dc),k);
 for(const t of [-3,-1,-.1,0,.15,.7,2,4]){
  const K=norm(add(c,dc,t));approx(K,k*Math.sqrt(1+t*t));
  const mg=Math.log(Z(K)/Z(k));ok(mg<=k*t*t/2+1e-12);
 }
 for(const theta of [-2,-.8,-.2,.1,.7,1.8]){
  const q=[Math.cos(theta),...scale(u.slice(1),Math.sin(theta))],shift=mul(q,c);
  approx(dot(c,shift),k*k*Math.cos(theta));
  ok(1-Math.cos(theta)<=theta*theta/2+1e-12);
 }
}
for(let i=1;i<=120;i++){
 const ds=[i/150,-i/200,(i%12)/15,-(i%15)/30],a=[1,0,0],P=[1,0,0,0];
 const evalAt=t=>ds.reduce((q,h,j)=>{
  const axis=a.map((_,l)=>+(l===j%3));
  return mul(q,[Math.cos(t*h),...scale(axis,Math.sin(t*h))]);
 },P);
 const eps=1e-3,L=ds.reduce((u,v)=>u+Math.abs(v),0);
 const d2=(evalAt(eps)[0]+evalAt(-eps)[0]-2*evalAt(0)[0])/(eps*eps);
 ok(Math.abs(d2)<=L*L+1e-6);
}
console.log(JSON.stringify({checks}));