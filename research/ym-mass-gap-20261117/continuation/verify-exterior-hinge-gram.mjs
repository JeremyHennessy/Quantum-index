import assert from 'node:assert/strict';
const nodes=[];
for(let i=0;i<4;i++)for(const x of [-2,2])nodes.push(Array.from({length:4},(_,j)=>i===j?x:0));
for(let m=0;m<16;m++)nodes.push(Array.from({length:4},(_,j)=>(m>>j)&1?1:-1));
const dot=(u,v)=>u.reduce((s,c,i)=>s+c*v[i],0), add=(u,v)=>u.map((x,i)=>x+v[i]), sub=(u,v)=>u.map((x,i)=>x-v[i]);
let checked=0,cert=0;
for(let j=0;j<8192;j++){
 const q=Array.from({length:6},(_,k)=>nodes[j%4===0&&k>0?j%24:((j+13*k)*(43+17*k)+j*j*(k+7)+k*11)%24]);
 const S=q.reduce(add), V=q.slice(2).reduce(add);
 assert.equal(dot(S,sub(q[0],q[1])),dot(V,sub(q[0],q[1])));
 if(dot(S,S)>=100){assert.ok(dot(V,V)>=36);cert++;}
 checked++;
}
assert.ok(cert>0);
console.log(JSON.stringify({exactIdentities:checked,goodShapeChecks:cert}));