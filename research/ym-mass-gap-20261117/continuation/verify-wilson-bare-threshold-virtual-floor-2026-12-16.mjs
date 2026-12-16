import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++;};
const point=(...x)=>x.join(','),edge=(a,b)=>[a,b].sort().join('/');
const square=(xyz,a,b)=>{const e=i=>xyz.map((x,j)=>x+(i===j)),u=point(...xyz),v=point(...e(a)),w=point(...e(b)),z=point(...e(a).map((x,j)=>x+(b===j)));return [edge(u,v),edge(v,z),edge(z,w),edge(w,u)];};
const sig=x=>x.slice().sort().join('|');
const xor=(a,b)=>[...a.filter(x=>!b.includes(x)),...b.filter(x=>!a.includes(x))];
const faces=[];
for(let x=-1;x<=2;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)faces.push(square([x,y,z],a,b));
const P=square([0,0,0],0,1),Q=square([1,0,0],0,1),rect=sig(xor(P,Q));
let hit=0;
for(const p of faces)for(const q of faces){
  if(sig(xor(p,q))!==rect)continue;
  ok((sig(p)===sig(P)&&sig(q)===sig(Q))||(sig(q)===sig(P)&&sig(p)===sig(Q)));hit++;
}
ok(hit===2);
const D=Array.from({length:8},(_,i)=>Array.from({length:4},(_,k)=>k===Math.floor(i/2)?(i%2?-1:1):0));
for(let a=0;a<4;a++)for(let b=0;b<4;b++)ok(D.reduce((n,u)=>n+u[a]*u[b],0)===(a===b?2:0));
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d],chi=q=>2*q[0];
let triple=0, norm=0;
for(const X of D)for(const Y of D){
  const want=chi(mul(X,Y));norm+=want*want;
  let val=0;
  for(const U of D){val+=chi(mul(X,inv(U)))*chi(mul(U,Y));}
  ok(val===4*want);triple+=want*val;
}
ok(norm===64&&triple===256);
const perOrder=triple/(8**3*4),twice=2*perOrder;
ok(perOrder===1/8&&twice/(9*6)===1/216);
console.log(JSON.stringify({checks,orderedFacePairs:hit,coefficient:"1/216"}));
