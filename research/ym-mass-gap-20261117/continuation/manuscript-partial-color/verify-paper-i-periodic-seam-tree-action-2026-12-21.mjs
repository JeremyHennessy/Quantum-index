import assert from 'node:assert/strict';
let n=0;const a=x=>{assert.ok(x);n++};
const vec=L=>L.length?Array.from({length:L[0]},(_,x)=>vec(L.slice(1)).map(v=>[x,...v])).flat():[[]];
const id=(mu,nu,x)=>[mu,nu,...x].join(':');
function faces(L){
 const d=L.length,V=L.reduce((x,y)=>x*y,1),W=V/L[0];
 if(d===1){a(V>0);return []}
 const points=vec(L.slice(1)),sel=[];
 for(let t=0;t<L[0]-1;t++)for(const y of points)for(let i=1;i<d;i++)sel.push(id(0,i,[t,...y]));
 const seen=new Set();
 for(const y of points){
   const i=y.findIndex(t=>t>0);if(i<0)continue;
   const z=y.slice();z[i]--;a(z.join(',')!==y.join(','));a(!seen.has(y.join(',')));seen.add(y.join(','));
   sel.push(id(0,i+1,[L[0]-1,...z]));
 }
 const rec=faces(L.slice(1));
 for(const p of rec){const [i,j,...z]=p.split(':').map(Number);sel.push(id(i+1,j+1,[0,...z]));}
 a(seen.size===W-1);a(sel.length===(d-1)*(V-1));a(new Set(sel).size===sel.length);return sel;
}
for(let d=1;d<=4;d++)for(const L of vec(Array(d).fill(4)).map(x=>x.map(y=>y+3)))faces(L);
// Exact finite noncommutative Q8 leaf/Haar test with a non-symmetric integer weight.
const Q=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const times=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const idx=x=>Q.findIndex(y=>x.every((v,i)=>v===y[i]));
const f=q=>2+idx(q)**2;
const z=Q.reduce((s,x)=>s+f(x),0);
for(const l of Q)for(const r of Q)for(const p of Q){
 a(Q.reduce((s,x)=>s+f(times(times(times(l,x),inv(p)),r)),0)===z);
 a(Q.reduce((s,x)=>s+f(times(l,times(inv(x),times(p,r)))),0)===z);
}
console.log(n+' exact periodic face/forest and noncommutative leaf checks');
