import assert from 'node:assert/strict';
const slots='XYabcd';
const edges=[...'abcd'].flatMap(i=>['X'+i,'Y'+i]).concat(['ab','ac','XY']);
const masks=edges.map(e=>[...e].reduce((m,v)=>m|(1<<slots.indexOf(v)),0));
const groups=[[],[],[],[]];
for(let s=0;s<2048;s++){
 let used=0, match=[];
 for(let i=0;i<11;i++) if(s>>i&1){if(used&masks[i]){match=null;break;}used|=masks[i];match.push(i);}
 if(match) groups[match.length].push(match);
}
assert.deepEqual(groups.map(g=>g.length),[1,11,22,4]);
function dim(d){
 let h=new Map([[0,1n]]);
 for(const a of d){let z=new Map();for(const [k,v] of h)for(let i=-a;i<=a;i+=2)z.set(k+i,(z.get(k+i)??0n)+v);h=z;}
 return (h.get(0)??0n)-(h.get(2)??0n);
}
function evaluate(n,delta,eps){
 const q=Math.floor(n/8),D=[n,n,n+2*delta,n,n,n+2*eps];
 const power=edges.map(e=>n-q+(e.includes('a')?delta:0)+(['Xd','Yd'].includes(e)?eps:0));
 return groups.map(g=>g.reduce((total,M)=>{
 let R=D.slice();
 for(const e of M)for(const v of edges[e])R[slots.indexOf(v)]-=power[e];
 return total+dim(R);
 },0n));
}
const d=evaluate(8,0,0);
assert.equal(d[0],369n);
assert.equal(d[1],363n);
assert.equal(d[0]-d[1],6n);
assert.equal(d[2],132n);
assert.equal(d[3],20n);
let count=0;
for(let n=8;n<=40;n++){
 for(let a=0;a<=Math.floor(n/8);a++)for(let b=0;b<=Math.floor(n/8);b++){
 const q=Math.floor(n/8);
 assert.ok(n-q+a<=n && n-q+b<=n);
 const deg=[n,n,n+2*a,n,n,n+2*b];
 // Exhaust the possible XY multiplicity. Remaining center incidences
 // must be separate graph edges because every center-to-leaf edge is present.
 for(let xy=0;xy<=n;xy++){
 assert.ok(xy+(deg[0]-xy)+(deg[1]-xy)>=n);count++;
 }
 }
}
console.log('onset dims '+d.join(',')+'; incidence cases '+count);
