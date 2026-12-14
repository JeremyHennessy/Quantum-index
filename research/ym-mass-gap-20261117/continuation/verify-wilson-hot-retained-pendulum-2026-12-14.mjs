import assert from "node:assert/strict";
const plus=(a,i,h,L)=>a.map((v,k)=>k===i?(v+h+L)%L:v);
const key=(a,i)=>a.join(",")+":"+i;
function square(o,i,j,s,L){
 const b=plus(o,i,1,L),c=plus(o,j,s,L),d=plus(b,j,s,L);
 return [[o,i],[s>0?b:d,j],[c,i],[s>0?o:c,j]];
}
let faceCases=0,witnesses=0;
for(const L of [8,12])for(const [i,j] of [[0,1],[0,2],[1,2]]){
 const p=square([0,0,0],i,j,1,L);
 const P=new Set(p.map(r=>key(...r)));
 // Cover the touching neighborhood, and one extra shell.
 for(let x=-2;x<=3;x++)for(let y=-2;y<=3;y++)for(let z=-2;z<=3;z++)
 for(const [r,t] of [[0,1],[0,2],[1,2]]){
  const q=square([x,y,z].map(a=>(a+L)%L),r,t,1,L),Q=new Set(q.map(e=>key(...e)));
  if(p.every(e=>Q.has(key(...e))))continue;
  const h=3-r-t;
  for(const e of q)if(!P.has(key(...e))){
   assert.ok([-1,1].some(s=>square(e[0],e[1],h,s,L).slice(1).every(v=>!P.has(key(...v))&&!Q.has(key(...v)))));
   witnesses++;
  }
  faceCases++;
 }
}
const options=Array.from({length:16},(_,n)=>[0,1,2,3].map(k=>n>>k&1?1:-1));
function dot(a,b){return a.reduce((r,s,k)=>r+s*b[k],0)}
assert.equal(options.filter(n=>dot(n,[1,4,2,3])===0).length,2);
assert.equal(dot([1,1,-1,-1],[1,4,2,3]),0);
function integrate(e,h=1/12000){
 let x=0,y=1,t=0,diagnostic=0;
 const f=(q,t)=>-8*Math.sin(q)+(e?Math.cos(2*t/e):0);
 for(let k=0;k<Math.round(.4/h);k++){
  const a=y,b=f(x,t);
  const c=y+h*b/2,d=f(x+h*a/2,t+h/2);
  const f1=y+h*d/2,g=f(x+h*c/2,t+h/2);
  const i=y+h*g,j=f(x+h*f1,t+h);
  x+=h*(a+2*c+2*f1+i)/6;y+=h*(b+2*d+2*g+j)/6;t+=h;
  diagnostic+=h*(e?Math.cos(2*t/e):0);
 }
 return {x,y,diagnostic};
}
const ref=integrate(0);assert.ok(Math.cos(ref.x)<.99);
let comparisons=0;
for(const e of [1/4,1/8,1/16,1/32,1/64,1/128]){
 const a=integrate(e), b=integrate(e,1/24000);
 assert.ok(Math.hypot(a.x-ref.x,a.y-ref.y)<=4*e);
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<1e-8);
 assert.ok(Math.abs(b.diagnostic)<=e/2+1/12000);
 comparisons++;
}
let balances=0,tails=0;
for(let a=0;a<25;a++)for(let b=0;b<25;b++){
 const l=2**-a,z=2**-b,T=1/Math.max(l,Math.sqrt(z)),bound=Math.sqrt(l+Math.sqrt(z));
 assert.ok(T>=1 && l*Math.sqrt(T)<=bound && z*T**1.5<=bound+1e-12 && 1/Math.sqrt(T)<=bound);
 balances++;
}
for(const m of [2,3,4,5,6])for(const R of [2,4,8,16,32]){
 let s=0;
 for(let j=0;j<40;j++){const v=2**j*R;s+=v**(-2*m)*(1+2*v)}
 assert.ok(s<4*R**(1-2*m));
 tails++;
}
let smallBall=0;
for(const T of [1,3,10,40,200,1000]){
 let s=T;
 for(let j=0;j<40;j++){const lo=2**j/T;s+=Math.min(1,2*lo)*Math.min(T*T,4/(lo*lo));}
 assert.ok(s<=40*T);smallBall++;
}
console.log({faceCases,witnesses,comparisons,balances,tails,smallBall});
