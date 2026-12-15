import assert from "node:assert/strict";
const L=8,V=L**3,E=3*V;
const v=(x,y,z)=>((x+L)%L)+L*((y+L)%L)+L*L*((z+L)%L);
const sh=(i,d)=>{const a=[i%L,Math.floor(i/L)%L,Math.floor(i/L/L)];a[d]++;return v(...a)};
const e=(i,d)=>3*i+d,F=[],adj=Array.from({length:E},()=>[]),probe=Array.from({length:E},()=>[]);
for(let i=0;i<V;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
 const f=[e(i,a),e(sh(i,a),b),e(sh(i,b),a),e(i,b)], j=F.length;
 F.push(f);f.forEach((t,d)=>{adj[t].push(j);probe[t].push([j,d<2?1:-1]);});
}
for(let d=0;d<3;d++)for(let i=0;i<V;i++){
 if([i%L,Math.floor(i/L)%L,Math.floor(i/L/L)][d])continue;
 let x=i;for(let j=0;j<L;j++){probe[e(x,d)].push([F.length+3*i+d,1]);x=sh(x,d);}
}
function add(a,b){const c=new Map(a);for(const [i,x] of b){const y=(c.get(i)||0)+x;if(y)c.set(i,y);else c.delete(i);}return c;}
const arr=new Int8Array(F.length+3*V);
function put(h){const seen=[];for(const [i,x] of h)for(const [j,y] of probe[i]){arr[j]+=x*y;seen.push(j);}return seen;}
const W=F.map(f=>Array.from({length:16},(_,u)=>f.map((i,j)=>[i,(u>>j)&1?-1:1])));
const k=add(W[0][12],W[3][12]);assert.equal(k.size,6);
const u=put(k), sk=arr.slice();arr.fill(0);
const r=sk.findIndex(x=>x!==0),a=sk[r];assert.ok(a);
let checks=0,zero=0,plus=0,minus=0,pairs=0;
function test(x,y){
 ++checks;
 const seen=put(x);
 if(y)seen.push(...put(y));
 const b=arr[r];
 let match=true;
 for(const i of seen)if(a*arr[i]!==b*sk[i]){match=false;break;}
 if(match)for(const i of u)if(a*arr[i]!==b*sk[i]){match=false;break;}
 for(const i of seen)arr[i]=0;
 if(!match)return;
 assert.ok(y);const h=add(x,y);
 if(!b){++zero;assert.equal(h.size,0);return;}
 assert.equal(Math.abs(b),Math.abs(a));
 for(const i of new Set([...k.keys(),...h.keys()]))assert.equal(a*(h.get(i)||0),b*(k.get(i)||0));
 if(a===b)++plus;else ++minus;
}
W.forEach(ws=>ws.forEach(h=>test(h)));
for(let i=0;i<F.length;i++){
 const js=new Set(F[i].flatMap(t=>adj[t]).filter(j=>j>=i));
 for(const j of js){++pairs;for(const x of W[i])for(const y of W[j])test(x,y);}
}
assert.ok(plus&&minus);console.log(JSON.stringify({L,checks,pairs,zero,plus,minus}));
