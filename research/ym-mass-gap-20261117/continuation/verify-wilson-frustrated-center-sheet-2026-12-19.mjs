// Node 20+. Exact quaternion/bit checks for periodic twisted Wilson fibers.
import assert from "node:assert/strict";
let checks=0;const eq=(x,y)=>{assert.equal(x,y);checks++};
const dims=[4,4,4,4], axes=[0,1,2,3], coords=[];
for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++)for(let t=0;t<4;t++)coords.push([x,y,z,t]);
const add=(v,i,k=1)=>v.map((b,j)=>j===i?(b+k+4)%4:b);
const qmul=(a,b)=>{
 const sign=(a<0?-1:1)*(b<0?-1:1);a=Math.abs(a);b=Math.abs(b);
 return sign*[[0,0,0,0,0],[0,1,2,3,4],[0,2,-1,4,-3],[0,3,-4,-1,2],[0,4,3,-2,-1]][a][b];
};
const inv=a=>Math.abs(a)===1?a:-a;
const link=(v,i,s)=> i===0&&v[0]===s[0]?2:i===1&&v[1]===s[1]?3:1;
const signbit=(v,i,s)=>+(link(v,i,s)<0);
const tr=(v,i,j,s)=>[link(v,i,s),link(add(v,i),j,s),inv(link(add(v,j),i,s)),inv(link(v,j,s))].reduce(qmul,1);
const key=(v,i,j)=>v.join("")+i+j;
const transpose=(v,i,j,f)=>f(v,i)^f(add(v,i),j)^f(add(v,j),i)^f(v,j);
const all=[];
for(let x=0;x<4;x++)for(let y=0;y<4;y++)all.push([x,y]);
const plane=(v,i,j,s)=> +(i===0&&j===1&&v[0]===s[0]&&v[1]===s[1]);
const F=[];
for(const s of all){
 let count=0, sh=new Map();
 for(const v of coords)for(const i of axes)for(const j of axes.filter(k=>k>i)){
  const t=tr(v,i,j,s);eq(Math.abs(t),1);
  const n=+(t<0);eq(n,plane(v,i,j,s));sh.set(key(v,i,j),n);count+=n;
 }
 eq(count,16);F.push(sh);
 for(let z=0;z<4;z++)for(let t=0;t<4;t++){
  let parity=0;for(let x=0;x<4;x++)for(let y=0;y<4;y++)parity^=sh.get(key([x,y,z,t],0,1));eq(parity,1);
 }
}
// Translate sheets one column/row by a genuine periodic link-sign coboundary.
for(const s of all)for(const dir of [0,1]){
 const dest=s.map((x,i)=>i===dir?(x+1)%4:x);
 const flip=(v,i)=>dir===0?+(i===1&&v[0]===dest[0]&&v[1]===s[1]):+(i===0&&v[1]===dest[1]&&v[0]===s[0]);
 for(const v of coords)for(const i of axes)for(const j of axes.filter(k=>k>i)){
  eq(transpose(v,i,j,flip),plane(v,i,j,s)^plane(v,i,j,dest));
 }
}
// Exact occupancy covariance and wavelength-four integer cosine response.
for(const p of [[0,0,0,0],[1,1,3,2]])for(const q of coords){
 let n=0,m=0,B=0;
 for(const f of F){const a=f.get(key(p,0,1)),b=f.get(key(q,0,1));n+=a;m+=b;B+=a*b;}
 eq(16*B-n*m,p[0]===q[0]&&p[1]===q[1]?15:-1);
}
const cos=[1,0,-1,0],tResp=[];
for(const f of F){
 const v=Array(4).fill(0),h=Array(4).fill(0),electric=Array(4).fill(0);
 for(const p of coords){
  v[p[3]]+=2*cos[p[0]]*f.get(key(p,0,1));
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)h[p[3]]+=2*f.get(key(p,i,j));
  for(let i=0;i<3;i++)electric[p[3]]+=2*f.get(key(p,i,3));
 }
 for(const z of h)eq(z,8);for(const z of electric)eq(z,0);
 for(const z of v)eq(z,v[0]);tResp.push(v);
}
for(let t=0;t<4;t++)for(let u=0;u<4;u++){
 eq(tResp.reduce((v,x)=>v+x[t],0),0);eq(tResp.reduce((v,x)=>v+x[t]*x[u],0),512);
}
console.log(JSON.stringify({exactAssertions:checks,volume:coords.length,minimalSheetPositions:F.length,plaquettesPerSheet:16,squaredRawSliceSum:512}));
