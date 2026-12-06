import assert from 'node:assert/strict';
let checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++};
const p=1000003;
const mod=x=>(x%p+p)%p;
function power(x,n){let v=1;for(;n;n>>=1,x=mod(x*x))if(n&1)v=mod(v*x);return v}
function permutations(a){
 if(a.length===0)return [[]];
 return a.flatMap((x,i)=>permutations(a.filter((y,j)=>j!==i)).map(v=>[x,...v]));
}
function matchings(a){
 if(a.length===0)return [[]];
 const [x,...tail]=a;
 return tail.flatMap((y,i)=>matchings(tail.filter((_,j)=>i!==j)).map(v=>[[x,y],...v]));
}
const seq=[0,1,2,3,4,5], z=[0,1,3,8,19,42];
const group=permutations(seq), mm=matchings(seq);
const pts=group.map(g=>mm.map(m=>m.reduce((q,[a,b])=>mod(q*(z[g[b]]-z[g[a]])),1)));
eq(group.length,720);eq(mm.length,15);
const normalized=pts.map(a=>a.map(v=>mod(v*power(a[0],p-2))).join(','));
eq(new Set(normalized).size,720);
const v=pts[0], forms=pts.slice(1).map(q=>{
 const j=q.findIndex((val,i)=>mod(val*v[0]-q[0]*v[i])!==0);
 if (j<0) throw Error('Orbit not separated');
 return [j,q[j],q[0]];
});
const h=pts.map(q=>forms.reduce((a,[j,b,c])=>mod(a*mod(c*q[j]-b*q[0])),1));
eq(h[0]===0,false);
for(let i=1;i<h.length;i++)eq(h[i],0);
const order=new Map(group.map((g,i)=>[g.join(''),i]));
const occupiedColumns=new Set();
for(const a of group){
 const row=group.map(b=>h[order.get(a.map(k=>b[k]).join(''))]);
 eq(row.filter(x=>x!==0).length,1);
 occupiedColumns.add(row.findIndex(x=>x!==0));
}
eq(occupiedColumns.size,720);
console.log(checks+' exact finite-field orbit and translate-matrix checks');
