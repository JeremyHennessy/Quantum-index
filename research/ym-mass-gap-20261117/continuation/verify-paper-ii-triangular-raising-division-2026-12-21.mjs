import assert from 'node:assert/strict';
const q=x=>(x%3+3)%3;
let checks=0;
const ck=x=>{assert.ok(x);checks++};
const all=ds=>ds.reduce((A,d)=>A.flatMap(v=>Array.from({length:d+1},(_,i)=>[...v,i])),[[]]);
function rank(A){const piv=new Map();for(const row of A){const r=new Map(row);while(r.size){
 const i=Math.min(...r.keys()),w=r.get(i),p=piv.get(i);if(!p){for(const [k,x] of r)r.set(k,q(x*w));piv.set(i,r);break;}
 for(const [k,x] of p){const y=q((r.get(k)??0)-w*x);if(y)r.set(k,y);else r.delete(k);}
 }}return piv.size;}
const add=(r,k,x)=>{x=q((r.get(k)??0)+x);if(x)r.set(k,x);else r.delete(k)};
for(let a=2;a<=14;a+=3)for(let b=0;b<=9;b++){
 const d=[a,b,2],p=all(d),id=new Map(p.map((v,i)=>[v.join(','),i]));
 const E=p.map(v=>{const r=new Map();for(let l=0;l<d.length;l++){const m=d[l]-v[l];if(m%3){const w=[...v];w[l]++;add(r,id.get(w.join(',')),m)}}return r;});
 const powers=[E];for(let k=2;k<=3;k++)powers.push(powers.at(-1).map(r=>{const s=new Map();for(const [i,x] of r)for(const [j,z] of E[i])add(s,j,x*z);return s;}));
 ck(rank(powers[0])===2*p.length/3);ck(rank(powers[1])===p.length/3);ck(powers[2].every(v=>v.size===0));
}
const falling=(n,k)=>k===0?1:k===1?n:n*(n-1);
for(let n=2;n<=83;n+=3)for(let x=0;x<=n;x++)for(let d=0;d<3;d++){
 const c=q(falling(x,d)*falling(n-x,2-d));
 if(c){ck(x%3===d);ck((x-d)%3===0);ck((n-x-2+d)%3===0);}
}
console.log(JSON.stringify({checks}));
