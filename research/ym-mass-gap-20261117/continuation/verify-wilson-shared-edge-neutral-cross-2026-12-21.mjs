import assert from 'node:assert/strict';
let tests=0;
function eq(x,y){assert.deepEqual(x,y);tests++;}
const basis=[...Array(4).keys()].flatMap(i=>[-1,1].map(s=>Array.from({length:4},(_,j)=>i===j?s:0)));
const dot=(u,v)=>u.reduce((a,x,i)=>a+x*v[i],0);
let a0=0,a1=0,cr=0;
for(const u of basis)for(const v of basis)for(const w of basis){
  const A=dot(u,v)*dot(u,w), c=dot(v,w), B=4*A-c;
  a0+=c*c; a1+=B*B; cr+=c*B;
  const grad=dot(v.map((s,i)=>s-u[i]*dot(u,v)),w.map((s,i)=>s-u[i]*dot(u,w)));
  eq(4*grad,3*c-B);
}
eq(a0,128);eq(a1,384);eq(cr,0);
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const f=(x,y=1n)=>{x=BigInt(x);y=BigInt(y);const g=gcd(x,y);return [x/g,y/g];};
const add=([a,b],[c,d])=>f(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>f(a*c,b*d);
const exp=(k,n)=>mul(add(f(1,72),f(1,3*k)),f(n,64));
for(const [k,l,R,M] of [[18,26,44928,3744],[24,24,0,0]]){
 const a=exp(k,1), b=exp(l,3);
 eq(add(add(a,b),f(-1,576)),R?f(1,R):f(0));
 eq(add(mul(f(3),a),mul(f(-1),b)),M?f(1,M):f(0));
}
for(const L of [5,6,7,8]){
 const site=(x,y,z)=>((z*L+y)*L+x);
 function step(s,d){
  const c=[s%L,Math.floor(s/L)%L,Math.floor(s/L/L)];
  c[d]=(c[d]+1)%L;return site(...c);
 }
 const faces=[];
 for(let s=0;s<L**3;s++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
   faces.push([3*s+i,3*s+j,3*step(s,i)+j,3*step(s,j)+i]);
 const mk=(a,b)=>{const set=new Set(a);for(const x of b)set.has(x)?set.delete(x):set.add(x);return [...set].sort((x,y)=>x-y).join(',');};
 const peers=new Map(), lookup=new Map();
 for(let i=0;i<faces.length;i++)for(const e of faces[i]){
  if(!peers.has(e))peers.set(e,[]);peers.get(e).push(i);
 }
 for(let i=0;i<faces.length;i++)for(const j of new Set(faces[i].flatMap(e=>peers.get(e))))if(j>i)lookup.set(mk(faces[i],faces[j]),0);
 for(let i=0;i<faces.length;i++)for(let j=i+1;j<faces.length;j++){
  const k=mk(faces[i],faces[j]);if(lookup.has(k))lookup.set(k,lookup.get(k)+1);
 }
 eq(lookup.size,18*L**3);
 for(const n of lookup.values())eq(n,1);
}
console.log(tests+' exact shared-edge checks');
