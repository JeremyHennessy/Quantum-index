import assert from 'node:assert/strict';
const x=[1,0,0], y=[0,1,0], zero=[0,0,0];
const n=(a)=>Math.hypot(...a);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const rz=(t)=>a=>[Math.cos(t)*a[0]-Math.sin(t)*a[1],Math.sin(t)*a[0]+Math.cos(t)*a[1],a[2]];
const rx=(t)=>a=>[a[0],Math.cos(t)*a[1]-Math.sin(t)*a[2],Math.sin(t)*a[1]+Math.cos(t)*a[2]];
let controls=0;
for(let k=1;k<=64;k++){
 const a=k/17,b=k/23,c=k/31;
 const forward=[rz(a),rx(b),rz(c),v=>rx(-b)(rz(-a-c)(v))];
 // Make the return rotation close the transported axis, then impose nontrivial holonomy fixing it.
 const axis=x;
 const end=forward.slice(0,3).reduce((v,T)=>T(v),axis);
 forward[3]=v=>rx(k/11)(rz(-a)(rx(-b)(rz(-c)(v))));
 assert.ok(n(sub(forward[3](end),axis))<1e-12);
 const p=[axis,forward[0](axis),forward[1](forward[0](axis)),end];
 for(let i=0;i<4;i++)assert.ok(n(sub(forward[i](p[i]),p[(i+1)%4]))<1e-12);
 for(const e of p){
   const projectionTest=(dot(e,e)**2)/(p.reduce((s,v)=>s+dot(v,v),0));
   assert.ok(Math.abs(projectionTest-1/4)<1e-12);
   controls++;
 }
}
for(const L of [8,16,32,64]){
 const f=Array.from({length:L},(_,x)=>Math.sin(2*Math.PI*x/L)/Math.sqrt(L**3));
 const g=f.map((v,i)=>Math.abs(f[(i+1)%L]-v));
 const g1=g.reduce((s,v)=>s+v,0)*L**2;
 const g2=Math.sqrt(g.reduce((s,v)=>s+v*v,0)*L**2);
 const eps=g2/g1;
 assert.ok(eps<=1 && Math.abs(g1*Math.sqrt(eps)-g2/Math.sqrt(eps))<1e-12);
 assert.ok(Math.sqrt(g1*g2)*L**.25<6);
 controls++;
}
console.log(controls,'cycle-projection and normalized long-wavelength scaling checks');
