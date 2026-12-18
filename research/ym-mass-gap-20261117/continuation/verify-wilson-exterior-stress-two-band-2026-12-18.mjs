import assert from "node:assert/strict";
const shift=(x,d,L,k=1)=>x.map((v,i)=>i===d?(v+k+L)%L:v);
const key=(x,d)=>x.join(",")+":"+d;
const edge=(x,i)=>key(x,i);
const pla=(x,i,j,L)=>new Set([edge(x,i),edge(x,j),edge(shift(x,i,L),j),edge(shift(x,j,L),i)]);
const xor=(a,b)=>new Set([...a].filter(e=>!b.has(e)).concat([...b].filter(e=>!a.has(e))));
const hash=a=>[...a].sort().join("|");
let checks=0;
for(const L of [7,8,9]){
 const ps=new Map(),inc=new Map();
 for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const z=pla([a,b,c],i,j,L),k=hash(z); ps.set(k,0);
 for(const e of z)inc.set(e,[...(inc.get(e)||[]),z]);
 }
 const loops=new Set();
 for(const pp of inc.values()){
 assert.equal(pp.length,4);checks++;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=pp[i],b=pp[j],z=xor(a,b),k=hash(z);
 assert.equal(z.size,6);assert(!loops.has(k));loops.add(k);checks+=2;
 for(const q of [a,b])ps.set(hash(q),ps.get(hash(q))+1);
 }}
 assert.equal(loops.size,18*L**3);checks++;
 for(const m of ps.values()){assert.equal(m,12);checks++;}
}
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
for(let q=1;q<=1300;q++){
 const v=[q%17-8,q%13-6,q%11-5,q%7-3],w=[q%23-11,q%19-9,q%29-14,q%31-15];
 let z=0;for(let k=0;k<4;k++)for(const a of [-1,1]){
 const u=Array.from({length:4},(_,i)=>i===k?a:0);z+=dot(u,v)*dot(u,w);
 }
 assert.equal(z,2*dot(v,w));checks++;
}
const near=-6*(1/6+1/12), far=(-1/4)*(1/6-1/12);
assert.equal(near,-1.5);assert(Math.abs(far+1/48)<1e-15);checks+=2;
assert.equal(near**2*3/4,27/16);assert(Math.abs(far**2*18-1/128)<1e-15);checks+=2;
console.log(JSON.stringify({checks,scope:"periodic support/parity, exact Haar second-moment cubature, and analytic coefficients"}));
