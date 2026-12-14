// Finite algebra/geometry checks for the retained-SO(3) sign innovation decomposition.
import assert from "node:assert/strict";
const L=8, id=(x,d)=>3*(x[0]+L*x[1]+L*L*x[2])+d, shift=(x,d)=>x.map((a,i)=>(a+(i===d?1:0))%L);
const faces=[];const linkFaces=new Map();
const allEdges=Array.from({length:3*L**3},(_,i)=>i);
const bits=[];
for(let i=0;i<allEdges.length;i++){
 const k=Math.floor(i/3), d=i%3, x=[k%L, Math.floor(k/L)%L, Math.floor(k/L**2)];
 bits[i]=x.slice(0,d).reduce((a,b)=>a+b,0)%2;
}
function plaquette(x,d,k){return [id(x,d),id(shift(x,d),k),id(shift(x,k),d),id(x,k)];}
for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let d=0;d<3;d++)for(let k=d+1;k<3;k++){
 const p=plaquette([x,y,z],d,k);
 assert.equal(p.reduce((s,i)=>s^bits[i],0),1);
 faces.push(p);for(const e of p){const a=linkFaces.get(e)||[];a.push(p);linkFaces.set(e,a);}
}
for(const [e,a] of linkFaces){assert.equal(a.length,4);assert.equal(a.reduce((s,p)=>s+p.filter(i=>i!==e).length,0),12);}
const cube=[[0,1,2,3],[4,5,6,7],[0,4,8,9],[1,5,9,10],[2,6,10,11],[3,7,8,11]];
const amps=[1,-.4,.7,.6,-.9,.3];
let momentChecks=0;
for(const z of [.001,.01,.03,.07]){
 let Z=0, a=Array(6).fill(0),b=Array.from({length:6},()=>Array(6).fill(0));
 for(let n=0;n<4096;n++){
  const s=cube.map(p=>p.reduce((s,i)=>s*(n>>i&1?-1:1),1)),w=Math.exp(z*s.reduce((r,x,i)=>r+x*amps[i],0));
  Z+=w;for(let i=0;i<6;i++){a[i]+=w*s[i];for(let j=0;j<6;j++)b[i][j]+=w*s[i]*s[j];}
 }
 for(let i=0;i<6;i++){assert(Math.abs(a[i]/Z)<=4*z);momentChecks++;for(let j=i+1;j<6;j++){assert(Math.abs(b[i][j]/Z)<=20*z*z);momentChecks++;}}
}
function curlWitness(){
 const root=[0,0,0],face=plaquette(root,0,1),p=new Map(),magnitudes=[1,2,4,8];
 const add=(e,v)=>p.set(e,(p.get(e)||0)+v);
 for(let i=0;i<4;i++){
  const e=face[i],d=e%3,u=Math.floor(e/3),x=[u%L,Math.floor(u/L)%L,Math.floor(u/L**2)],q=plaquette(x,d,2);
  assert.equal(q.filter(j=>face.includes(j)).length,1);
  q.forEach((j,k)=>add(j,(k<2?1:-1)*magnitudes[i]));
 }
 const div=new Map();for(const [e,v] of p){const u=Math.floor(e/3),d=e%3,x=[u%L,Math.floor(u/L)%L,Math.floor(u/L**2)],i=Math.floor(id(shift(x,d),0)/3);div.set(u,(div.get(u)||0)+v);div.set(i,(div.get(i)||0)-v);}
 assert([...div.values()].every(v=>v===0));assert.deepEqual(face.map(e=>p.get(e)),magnitudes);
 for(let k=0;k<16;k++)assert(Math.abs(magnitudes.reduce((s,v,i)=>s+2*(k>>i&1?-v:v),0))>=2);
 const lam=2*(1+2-4-8);
 for(const phi of [0,.2,.7,Math.PI/2,2.1]){
  const h=1e-4,q=-8*Math.sin(phi),fd=(Math.sin(phi)/(lam+h*q)-Math.sin(phi)/(lam-h*q))/(2*h);
  assert(Math.abs(fd-8*Math.sin(phi)**2/lam**2)<1e-9);
 }
 return {lam,derivativeAtHalfPi:8/lam**2};
}
console.log(JSON.stringify({centerParityFaces:faces.length,linkInfluenceRows:linkFaces.size,momentChecks,nonresonant:curlWitness()}));
