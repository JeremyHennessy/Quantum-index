import assert from 'node:assert/strict';
const add=(x,y)=>x.map((v,i)=>v+y[i]), sc=(c,x)=>x.map(v=>c*v), dot=(x,y)=>x.reduce((s,w,i)=>s+w*y[i],0);
const qmul=([a,b,c,d],[x,y,z,w])=>[a*x-b*y-c*z-d*w,a*y+b*x+c*w-d*z,a*z-b*w+c*x+d*y,a*w+b*z-c*y+d*x];
const norm=x=>Math.hypot(...x);
const normq=x=>sc(1/norm(x),x);
const S=(x,y)=>[y,x],Ry=(x,y)=>[sc(-1,x),y],Rz=(x,y)=>[x,sc(-1,y)];
const group=[];for(const a of [0,1])for(const b of [0,1])for(const s of [0,1])group.push([a,b,s]);
const act=([a,b,s],p)=>{let [x,y]=s?S(...p):p;return [sc((-1)**a,x),sc((-1)**b,y)]};
const chi=[
 ([a,b,s])=>1,
 ([a,b,s])=>(-1)**s,
 ([a,b,s])=>(-1)**(a+b),
];
const fn=[(x,y)=>dot(x,x)+dot(y,y),(x,y)=>dot(x,x)-dot(y,y),(x,y)=>dot(x,y)];
let seed=511,characters=0,quaternions=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%75)-37;
for(let k=0;k<900;k++){
 const p=[[rand(),rand(),rand()],[rand(),rand(),rand()]];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const val=group.reduce((s,g)=>s+chi[i](g)*fn[j](...act(g,p)),0)/8;
  assert.equal(val,i===j?fn[j](...p):0);characters++;
 }
 for(const [g,f] of [[Ry,(x,y)=>dot(x,x)],[Rz,(x,y)=>dot(y,y)]])assert.equal(f(...g(...p)),f(...p));
 const U=normq([9,rand(),rand(),rand()]), V=normq([13,rand(),rand(),rand()]);
 assert(Math.abs(U[0]*V[0]-qmul(U,V)[0]-dot(U.slice(1),V.slice(1)))<1e-14);
 quaternions++;
}
const weight=(3/4)**2*3/21;assert.equal(weight,9/112);
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const ortho=group.reduce((s,g)=>s+chi[i](g)*chi[j](g),0);
 assert.equal(ortho,i===j?8:0);
}
console.log({characterProjectorChecks:characters,quaternionCompositeChecks:quaternions,magneticCrossWeight:weight});
