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

const k=add(add(W[0][12],W[3][12]),W[6][12]),l=add(add(W[9][12],W[12][12]),W[15][12]);
const norm=h=>[...h.values()].reduce((a,v)=>a+Math.abs(v),0);
const dot=(a,b)=>[...a].reduce((x,[i,v])=>x+v*(b.get(i)||0),0);
assert.equal(norm(k),8);assert.equal(norm(l),8);assert.equal(dot(k,l),-1);
assert.equal(norm(add(k,l)),14);assert.equal(norm(add(k,[...l].map(([i,v])=>[i,-v]))),16);
const uk=put(k),sk=arr.slice();arr.fill(0);
const ul=put(l),sl=arr.slice();arr.fill(0);
const pivots=[...new Set([...uk,...ul])];let p,q,det=0;
for(const i of pivots){for(const j of pivots){const d=sk[i]*sl[j]-sk[j]*sl[i];if(d){p=i;q=j;det=d;break;}}if(det)break;}
assert.ok(det);
let checks=0,zero=0;
function test(x,y){
 ++checks;
 const seen=put(x);if(y)seen.push(...put(y));
 const a=arr[p]*sl[q]-arr[q]*sl[p], b=sk[p]*arr[q]-sk[q]*arr[p];
 let match=true;
 for(const i of seen)if(det*arr[i]!==a*sk[i]+b*sl[i]){match=false;break;}
 if(match)for(const i of pivots)if(det*arr[i]!==a*sk[i]+b*sl[i]){match=false;break;}
 for(const i of seen)arr[i]=0;
 if(!match)return;
 assert.ok(y);assert.equal(a,0);assert.equal(b,0);assert.equal(add(x,y).size,0);zero++;
}
W.forEach(ws=>ws.forEach(x=>test(x)));
for(let i=0;i<F.length;i++)for(const j of new Set(F[i].flatMap(t=>adj[t]).filter(j=>j>=i)))for(const x of W[i])for(const y of W[j])test(x,y);
let modes=0;
for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++){
 const n=norm(add([...k].map(([i,v])=>[i,a*v]).filter(x=>x[1]),[...l].map(([i,v])=>[i,b*v]).filter(x=>x[1])));
 assert.equal(n,7*(Math.abs(a)+Math.abs(b))+Math.abs(a-b));
 if(n<=12)assert.ok(Math.abs(a)+Math.abs(b)<=1);
 modes++;
}
assert.equal(dot(k,k)+dot(k,l),7);assert.equal(dot(k,k)-dot(k,l),9);
console.log(JSON.stringify({checks,zero,rank:2,modes,gram:[[8,-1],[-1,8]],omegaSquaredAtReference:[28/18,36/18]}));
