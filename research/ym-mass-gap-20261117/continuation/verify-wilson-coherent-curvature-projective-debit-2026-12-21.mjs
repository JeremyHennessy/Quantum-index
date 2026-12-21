import assert from 'node:assert/strict';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const cc=a=>[a[0],-a[1],-a[2],-a[3]],diff=(a,b)=>a.reduce((s,x,i)=>s+(x-b[i])**2,0);
let errors=0, checks=0;
for(const L of [3,4,5,6,7])for(let k=1;k<=7;k++)for(let z=0;z<8;z++){
 const t=k/12, c=Math.cos(t),s=Math.sin(t),V=L**3;
 const P=[ [c,s,0,0],[c,0,s,0],[1,0,0,0] ];
 const loop=mul(mul(mul(P[0],P[1]),cc(P[0])),cc(P[1]));
 const id=[1,0,0,0];
 assert.ok(Math.abs(diff(loop,id)-4*s**4)<1e-13);checks++;
 const qp=Array.from({length:V},(_,i)=>{const b=[Math.cos(i+k),Math.sin(i+k),Math.cos(i/3),Math.sin(i/3)];return b.map(x=>x/Math.sqrt(2))});
 const p=(x,y,h)=>((h%L)*L+y%L)*L+x%L;
 const e=(x,y,h,d)=>{const next=p(x+(d===0),y+(d===1),h+(d===2));const q=qp[p(x,y,h)], f=([x,y,h][d]===L-1&&(z>>d&1))?-1:1;return diff(mul(q,P[d]).map(t=>t*f),qp[next])};
 let total=0;
 for(let h=0;h<L;h++)for(let y=0;y<L;y++)for(let x=0;x<L;x++){
  const a=e(x,y,h,0),b=e(x,y,h,1);
  const boundary=a+b+e((x+1)%L,y,h,1)+e(x,(y+1)%L,h,0);
  assert.ok(boundary+1e-12>=s**4);checks++;
  total+=a+b;
 }
 assert.ok(total+1e-10>=V*s**4/2);checks++;
}
console.log(checks+' quaternion, seam and plaquette checks; floating-point algebra only');
