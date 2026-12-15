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
const k=add(add(W[0][12],W[3][12]),W[6][12]);assert.equal(k.size,8);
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
 assert.fail('unexpected secondary resonance');
 for(const i of new Set([...k.keys(),...h.keys()]))assert.equal(a*(h.get(i)||0),b*(k.get(i)||0));
 if(a===b)++plus;else ++minus;
}
W.forEach(ws=>ws.forEach(h=>test(h)));
for(let i=0;i<F.length;i++){
 const js=new Set(F[i].flatMap(t=>adj[t]).filter(j=>j>=i));
 for(const j of js){++pairs;for(const x of W[i])for(const y of W[j])test(x,y);}
}


const neigh=F.map(f=>new Set(f.flatMap(t=>adj[t])));
let triples=0, matches=[];
for(let i=0;i<F.length;i++){
 const possible=new Set();
 for(const j of neigh[i])if(j>=i)for(const k of new Set([...neigh[i],...neigh[j]]))if(k>=i)
  possible.add(j<=k?j*F.length+k:k*F.length+j);
 for(const p of possible){
  const j=Math.floor(p/F.length),l=p%F.length,pv=new Set();
  for(const t of [...F[i],...F[j],...F[l]]){if(pv.has(t))pv.delete(t);else pv.add(t);}
  if(pv.size===8&&[...pv].every(t=>k.has(t)))matches.push([i,j,l].join(','));
  triples++;
 }
}
assert.equal(matches.join(';'),'0,3,6');
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
class Q {
 constructor(a,b=1){a=BigInt(a);b=BigInt(b);const g=gcd(a,b)*(b<0n?-1n:1n);this.a=a/g;this.b=b/g;}
 add(q){return new Q(this.a*q.b+q.a*this.b,this.b*q.b);}
 mul(q){return new Q(this.a*q.a,this.b*q.b);}
 toString(){return this.a+'/'+this.b;}
}
let H=new Q(0),V2=new Q(0);
for(const [a,b,l,ai,bi] of [[1,2,-3,0,-1],[2,-3,1,-1,0]]){
 // g=1/2(1/a²+1/b²), D_l g = -2(ai/a³+bi/b³)
 const g=new Q(1,2*a*a).add(new Q(1,2*b*b));
 const dg=new Q(-2*ai,a*a*a).add(new Q(-2*bi,b*b*b));
 const dot=ai+bi, S=a+b;
 const nested=g.mul(new Q(dot,l*l)).add(dg.mul(new Q(1,2*l)));
 const second=g.mul(new Q(dot,2*S*S)).add(dg.mul(new Q(-1,4*S)));
 assert.equal(second.toString(),nested.mul(new Q(1,2)).toString());
 H=H.add(nested.mul(new Q(1,3)));V2=V2.add(second);
}
assert.equal(H.toString(),'-1/18');
assert.equal(V2.toString(),'-1/12');
assert.equal(H.mul(new Q(-3)).add(V2.mul(new Q(-2))).toString(),'1/3');
let rational=0;
for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++){
 const c=-a-b;if(!a||!b||!c)continue;
 function nested(i,j,l,pi,pj){
  const g=new Q(1,2*i*i).add(new Q(1,2*j*j));
  const D=new Q(-2*pi,i*i*i).add(new Q(-2*pj,j*j*j));
  return g.mul(new Q(pi+pj,l*l)).add(D.mul(new Q(1,2*l)));
 }
 const h=nested(a,b,c,0,-1).add(nested(b,c,a,-1,0)).mul(new Q(1,3));
 assert.equal(h.toString(),new Q(-1,2*a*a*c*c).toString());rational++;
}
console.log(JSON.stringify({rational,L,checks,pairs,zero,triples,matches,H:H.toString(),V2:V2.toString()}));
