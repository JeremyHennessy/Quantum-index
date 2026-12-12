// Node >=18. Exact grounded-cycle, site-plaquette and radial controls for Paper I.
import assert from 'node:assert/strict';
const mod=(x,n)=>(x%n+n)%n;
const q=(x,d,s,n)=>x.map((v,i)=>i===d?mod(v+s,n):v);
const idx=x=>x.join(',');
const sq=(x,a,b,n)=>[x,q(x,a,1,n),q(q(x,a,1,n),b,1,n),q(x,b,1,n)];
let geometry=0,two=0,oneAfterHoles=0,holes=0,blocks=0,greens=0,loewner=0,flat=0,radial=0;
function hits(v,marked){
 return v.flatMap((x,i)=>{
  if(!marked.has(idx(x)))return [];
  const a=v[(i+3)%4],b=v[(i+1)%4];
  const hits=Number(a[0]!==x[0])+Number(b[0]!==x[0]);
  return hits===1?[idx(x)]:[];
 });
}
for(const n of [8,12,16,20,24,32]){
 const full=new Set,reduced=new Set;
 for(let x=0;x<n;x++)for(let y=0;y<n;y+=4)for(let z=0;z<n;z+=4){
  const k=idx([x,y,z]);full.add(k);if(x%5!==0)reduced.add(k);
 }
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
  const v=sq([x,y,z],a,b,n),j=hits(v,full),k=hits(v,reduced);
  assert(j.length===0||j.length===2);
  assert(j.filter(t=>reduced.has(t)).join(';')===k.join(';'));
  geometry++;two+=j.length===2;oneAfterHoles+=k.length===1;
 }
 for(let x=0;x<n;x++)for(let y=0;y<n;y+=4)for(let z=0;z<n;z+=4){
  const v=sq([x,y,z],0,1,n);assert(hits(v,full).length===2);
  assert(v[1][0]===mod(x+1,n));
 }
 // Flat field with one common SU(2) rotation on both ends on each marked row.
 // Four independent diagonal/non-diagonal unit quaternions; q times q-inverse is identity.
 for(const g of [[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]){
  const [w,x,y,z]=g,[v,p,q,r]=[w,-x,-y,-z], prod=[w*v-x*p-y*q-z*r,w*p+x*v+y*r-z*q,w*q-x*r+y*v+z*p,w*r+x*q-y*p+z*v];
  assert(prod[0]===1&&prod.slice(1).every(x=>x===0));flat+=full.size;
 }
}
for(let n=3;n<=180;n++)for(let L=1;L<Math.min(n,65);L++){
 const h=Math.ceil(n/(L+1)),mark=Array.from({length:h},(_,j)=>j*(L+1));
 const lens=mark.map((x,i)=>(i+1<h?mark[i+1]:n)-x-1);
 assert(lens.every(x=>x>=0&&x<=L)&&lens.reduce((s,x)=>s+x,0)===n-h);
 assert(h<=n/(L+1)+1&&h<n);
 holes++;blocks+=lens.length;
}
for(let k=1;k<=128;k++){
 let d=2n,prev=1n;
 for(let j=2;j<=k;j++)[d,prev]=[2n*d-prev,d];
 assert(d===BigInt(k+1));
 const G=(i,j)=>i===0||i===k+1?0:Math.min(i,j)*(k+1-Math.max(i,j));
 for(let i=1;i<=k;i++)for(let j=1;j<=k;j++){
  assert(2*G(i,j)-G(i-1,j)-G(i+1,j)===(i===j?k+1:0));greens++;
 }
 for(let seed=0;seed<20;seed++){
  const p=[0,...Array.from({length:k},(_,i)=>((i*17+seed*19)%32)-13),0];
  let en=0,z=0;for(let i=1;i<=k+1;i++){en+=(p[i]-p[i-1])**2;z+=p[i]**2;}
  assert(2*z<=(k+1)**2*en);loewner++;
 }
 const tent=[0,...Array.from({length:k},(_,i)=>Math.min(i+1,k-i)),0];
 const en=tent.slice(1).reduce((s,x,i)=>s+(x-tent[i])**2,0);
 assert(en<=k+1&&Math.max(...tent)<=k);
 for(const amp of [1,2,3,4,5]){
  // Box z_i in [amp*tent-1/4, amp*tent+1/4] fits the scaled chord domain
  // once sqrt(beta) >= amp*k+1, and no individual radius is clipped to zero.
  assert(tent.slice(1,-1).every(t=>4*amp*t-1>=3));
  const energy4=tent.slice(1).reduce((s,x,i)=>s+(2*amp*Math.abs(x-tent[i])+1)**2,0);
  assert(energy4<=(2*amp+1)**2*(k+1));radial++;
 }
}
console.log(JSON.stringify({geometry,two,oneAfterHoles,holes,blocks,greens,loewner,flat,radial}));
