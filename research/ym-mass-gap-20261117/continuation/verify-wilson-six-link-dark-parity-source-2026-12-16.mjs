import assert from 'node:assert/strict';
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);
const key=s=>Array.from(s).sort().join('|');
const sym=(u,v)=>new Set([...u,...v].filter(x=>u.has(x)!==v.has(x)));
const coord=(i,a)=>[a+(i&1),(i>>1)&1,(i>>2)&1];
const ed=(x,y)=>[x.join(''),y.join('')].sort().join('-');
const cycle=p=>new Set(p.map((x,j)=>ed(x,p[(j+1)%p.length])));
function loops(a){
 const out=new Map();
 function walk(q){
  if(q.length<6){for(const t of [1,2,4]){const j=q.at(-1)^t;if(!q.includes(j))walk([...q,j]);}return;}
  if(![1,2,4].includes(q[0]^q.at(-1)))return;
  const u=[0,1,2,3,4,5,6,7].filter(x=>!q.includes(x)),e=cycle(q.map(i=>coord(i,a)));
  out.set(key(e),{e,u});
 }
 for(let i=0;i<8;i++)walk([i]);return [...out.values()];
}

const mod=(a,L)=>(a+L)%L;
const bit=(p,d)=>p.slice(0,d).reduce((s,x)=>s+x,0)&1;
const shift=(p,a,L)=>p.map((x,i)=>mod(x+Number(i===a),L));
const step=(p,d,L)=>shift(p,d,L);
const parity=(es,L)=>[...es].reduce((n,e)=>{
 const [u,v]=e.split('-').map(x=>x.split('').map(Number));
 const d=u.findIndex((x,i)=>x!==v[i]);
 const base=step(u,d,L).every((x,i)=>x===v[i])?u:v;
 return n^bit(base,d);
},0);
let checks=0;
for(const L of [4,6,8,10,12])for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
 const p=[x,y,z];
 for(let d=0;d<3;d++)for(let e=d+1;e<3;e++){
  const a=step(p,d,L),b=step(p,e,L);
  assert.equal(bit(p,d)^bit(a,e)^bit(b,d)^bit(p,e),1);checks++;
  const a2=step(a,d,L), b1=step(a,e,L),b2=step(a2,e,L);
  assert.equal(bit(p,d)^bit(a,d)^bit(a2,e)^bit(b1,d)^bit(b,d)^bit(p,e),0);checks++;
 }
 for(let t=0;t<3;t++)for(let d=0;d<3;d++){
  const v=step(p,d,L), phase=u=>u.slice(t+1).reduce((s,x)=>s+x,0)&1;
  assert.equal(bit(shift(p,t,L),d)^bit(p,d),phase(p)^phase(v));checks++;
 }
}
for(const u of loops(2)){
 const p=parity(u.e,8);
 assert.equal(p,Number((u.u[0]^u.u[1])===7));checks++;
}
// Check exact coefficient cancellation and commutator exponent on a noncommuting
// algebraic control: H=d0 I+d2 g² I+g⁴E+g⁶F, A=gJ+g³Q.
const M=(x,y)=>x.map(r=>y[0].map((_,j)=>r.reduce((s,a,i)=>s+a*y[i][j],0)));
const sub=(x,y)=>x.map((r,i)=>r.map((v,j)=>v-y[i][j]));
const sum=(x,y)=>x.map((r,i)=>r.map((v,j)=>v+y[i][j]));
const scale=(a,x)=>x.map(r=>r.map(v=>a*v));
const zero=[[0,0],[0,0]], I=[[1,0],[0,1]];
for(let j=-5;j<=5;j++)for(let k=-5;k<=5;k++){
 const E=[[j,k],[k,-j]],F=[[k,j-3],[j-3,-k]],J=[[0,j+1],[-j-1,0]], Q=[[0,k-1],[1-k,0]];
 const h={0:scale(9,I),2:scale(7,I),4:E,6:F}, A={1:J,3:Q};
 const coeff={};
 for(const [u,H] of Object.entries(h)){
  coeff[u]=sum(coeff[u]??zero,scale(8-2*Number(u),H));
  for(const [v,Av] of Object.entries(A)){
   const n=Number(u)+Number(v)+1;
   coeff[n]=sum(coeff[n]??zero,scale(2,sub(M(H,Av),M(Av,H))));
  }
 }
 assert.deepEqual(coeff[3]??zero,zero);
 assert.deepEqual(coeff[4],zero);
 assert.deepEqual(coeff[5]??zero,zero);
 assert.deepEqual(coeff[6],sum(scale(-4,F),scale(2,sub(M(E,J),M(J,E)))));
 checks+=4;
}
console.log(checks+' center parity, seam gauge, and signed cancellation checks');

