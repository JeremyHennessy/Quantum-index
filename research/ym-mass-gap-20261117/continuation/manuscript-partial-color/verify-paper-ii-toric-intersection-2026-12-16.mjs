import assert from 'node:assert/strict';
const perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(x=>[v,...x])):[[]];
const choose=(x,k)=>{if(k>x||k<0)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(x-i+1)/BigInt(i);return a};
const g0=[[0,6],[1,6],[2,6]];let trees=[g0];
for(let leaf=3;leaf<6;leaf++){
 const v=leaf+4;
 trees=trees.flatMap(g=>g.map(([a,b],j)=>[...g.filter((_,i)=>i!==j),[a,v],[b,v],[leaf,v]]));
}
assert.equal(trees.length,105);
const pairs=([a,b,c,d])=>[[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]];
const qs=[];for(let a=1;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)qs.push([0,a,b,c]);
const dist=(g,a,b)=>{
 const seen=new Set([a]),queue=[[a,0]];
 for(const [v,d] of queue){if(v===b)return d;for(const e of g)if(e.includes(v)){const u=e[1-e.indexOf(v)];if(!seen.has(u)){seen.add(u);queue.push([u,d+1]);}}}
 throw Error('disconnected');
};
let quartets=0,orders=0;
for(const t of trees)for(const c of qs){
 const d=pairs(c).map(p=>p.reduce((z,[a,b])=>z+dist(t,a,b),0));
 const eq=d.map((v,i)=>v===Math.max(...d)?i:-1).filter(i=>i>=0);
 assert.equal(eq.length,2);
 const neighbor=eq.map(i=>pairs(c)[i][0][1]);
 assert.notEqual(neighbor[0],neighbor[1]);quartets++;
}
for(const p of perms([0,1,2,3,4,5])){
 const k=p.indexOf(0), left=k<3?p.slice(0,3):p.slice(3),right=k<3?p.slice(3):p.slice(0,3);
 const z=left.find(i=>i!==0),[a,b]=right;
 const first=([[0,a],[z,b]]).map(([i,j])=>p.indexOf(i)<p.indexOf(j)?[i,j]:[j,i]);
 const second=([[0,b],[z,a]]).map(([i,j])=>p.indexOf(i)<p.indexOf(j)?[i,j]:[j,i]);
 const counts=(t)=>Array.from({length:6},(_,i)=>t.map(([a,b])=>a===i?'0':b===i?'1':'').join('')).join('|');
 assert.equal(counts(first),counts(second));orders++;
}
let dimensions=0;
for(let q=1;q<=64;q++){
 const u=Array.from({length:2*q+1},(_,j)=>1+Math.min(j,2*q-j));
 const exact=u.reduce((a,b,j)=>a+BigInt(b*u[2*q-j]),0n);
 assert.equal(exact,choose(2*q+3,3)-4n*choose(q+2,3));
 assert.equal(exact,BigInt((q+1)*(2*q*q+4*q+3)/3));dimensions++;
}
console.log(JSON.stringify({trees:trees.length,quartets,orders,dimensions}));
