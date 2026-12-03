import assert from 'node:assert/strict';
let checks=0;const ck=v=>{assert.ok(v);checks++;};
const plus=(a,b)=>a.map((x,i)=>x+b[i]), mul=(a,s)=>a.map(x=>x*s);
const qm=([a,x,y,z],[b,u,v,w])=>[a*b-x*u-y*v-z*w,a*u+b*x+y*w-z*v,a*v+b*y+z*u-x*w,a*w+b*z+x*v-y*u];
const e=v=>{const t=Math.hypot(...v.slice(1));return t?[Math.cos(t),...v.slice(1).map(x=>Math.sin(t)*x/t)]:[1,0,0,0];};
const one=[1,0,0,0];const neg=v=>mul(v,-1);
const R=(a,b)=>qm(qm(e(neg(a)),e(plus(a,b))),e(neg(b)));
const dirs=[1,2,3].flatMap(i=>[-1,1].map(s=>[0,0,0,0].map((x,j)=>j===i?s:0)));
for(const h of [.3,.15,.075,.03,.01]){
 let m=[0,0,0,0],energy=0;
 for(const a of dirs)for(const b of dirs){
  const x=mul(a,h),y=mul(b,h);
  const r=R(x,y),d=plus(r,neg(one)),br=plus(qm(x,y),neg(qm(y,x)));
  ck(Math.hypot(...plus(d,mul(br,.5)))<4*h**3);
  ck(Math.abs(d[0]+Math.hypot(...d)**2/2)<1e-13);
  m=plus(m,mul(d,1/36));energy+=Math.hypot(...d)**2/36;
 }
 ck(Math.hypot(...m)<h**4);ck(energy>.4*h**4);
}
const S=[0,0,0,0];
for(const a of dirs)for(const b of dirs)for(const c of dirs){
 const u=plus(qm(a,b),neg(qm(b,a))),v=plus(qm(b,c),neg(qm(c,b)));
 for(let k=0;k<4;k++)S[k]+=u[k]*v[k];
}
ck(S.every(x=>x===0));
console.log(checks+" compact alignment and gauge proxy checks passed");
