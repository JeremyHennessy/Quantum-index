import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const pinned=readFileSync(new URL('./verify-paper-ii-exact-literal-torsion-onset-2026-12-17.mjs',import.meta.url));
assert.equal(createHash('sha1').update('blob '+pinned.length+'\0').update(pinned).digest('hex'),'6681c0d4fba7a5f07708d617e737958ac1ff5f59');
const src=pinned.toString('utf8');
const pre=src.slice(src.indexOf('const slots='),src.indexOf('const order=process.argv'));
const run=new Function('alternate',pre+"\nconst order=alternate?[5,3,1,2,0,4]:[0,2,4,1,5,3], orig=[8,8,8,8,8,8],U=[...polys(orig,order)],C=[...polys([1,1,8,8,8,8],order)];\nfunction ideal(D){return E.flatMap(([i,j])=>{const d=D.slice();d[i]-=m;d[j]-=m;const b=[...polys(d,order)],p=power(edge(i,j),m);if(b.length!==count(d))throw Error(\"count\");return b.map(q=>mul(p,q));});}\nfunction swap(k){const b=(k>>4)&15,c=(k>>8)&15;return (k&~4080)|(b<<8)|(c<<4);}\nfunction proj(p,s){const q=new Map(p);for(const [k,v] of p)add(q,swap(k),s*v);return q;}\nfunction box(p){return new Map([...p].filter(([k])=>[0,1,2,3].every(i=>((k>>(4*i))&15)>=2&&((k>>(4*i))&15)<=6)));}\nconst ideal0=ideal(orig);\nconst results=[];\nfor(const s of [1n,-1n]){\n const signed=(a)=>a.map(v=>proj(v,s));\n const u=signed(U),c=signed(C),i0=signed(ideal0);\n const rank10=pivots(i0).size, rank11=pivots([...i0,...c]).size, ambient=pivots(u).size;\n const chI=pivots(i0.map(box)),chart=pivots(u.map(box),new Map(chI)).size-chI.size, centralChart=pivots(c.map(box),new Map(chI)).size-chI.size;\n const map=[];\n for(let j=0;j<=5;j++){const D=orig.map((n,i)=>i<2?n+j:n), P=pivots(signed(ideal(D)));map.push(pivots(u,new Map(P)).size-P.size);}\n results.push({ambient,rank10,rank11,U0:ambient-rank10,U11:ambient-rank11,chart,centralChart,rank:map,kernel:map.map(v=>map[0]-v)});\n}\nreturn results;");
const expected=[{"ambient":195,"rank10":117,"rank11":128,"U0":78,"U11":67,"chart":31,"centralChart":11,"rank":[78,61,47,38,33,31],"kernel":[0,17,31,40,45,47]},{"ambient":174,"rank10":113,"rank11":123,"U0":61,"U11":51,"chart":18,"centralChart":10,"rank":[61,44,31,23,19,18],"kernel":[0,17,30,38,42,43]}];
for(const alt of [false,true])assert.deepEqual(run(alt),expected);
let poly=new Map([[0,1n]]);
for(const j of [1,1,1,1,2]){const m=new Map();for(const [k,v] of poly)for(let i=-8;i<=8;i+=2){const q=k+j*i;m.set(q,(m.get(q)??0n)+v);}poly=m;}
assert.equal(poly.get(0)-poly.get(-2),21n);
console.log('both exact parity certificates and the independent ambient trace passed');
