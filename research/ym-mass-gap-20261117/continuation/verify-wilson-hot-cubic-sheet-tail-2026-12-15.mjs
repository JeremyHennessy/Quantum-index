import assert from 'node:assert/strict';
let ordered=0,inc=0,cuts=0,graphs=0;
let seed=369845925;
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
for(const L of [8,12,16,20]){
 const mod=x=>(x%L+L)%L;
 const edge=(x,y,z,d)=>[mod(x),mod(y),mod(z),d].join(',');
 const vertex=(x,y,z)=>[mod(x),mod(y),mod(z)].join(',');
 const bottom=(x,y)=>edge(x,y,0,0);
 const strip=(x,y)=>[...Array.from({length:3},(_,i)=>bottom(x+i,y)),
 ...Array.from({length:3},(_,i)=>bottom(x+i,y+1)),edge(x,y,0,1),edge(x+3,y,0,1)];
 const loop=(x,y,z)=>[bottom(x,y),edge(x,y,z<0?-1:0,2),edge(x+1,y,z<0?-1:0,2),edge(x,y,z,0)];
 const all=Array.from({length:L*L},(_,i)=>[i%L,Math.floor(i/L)]);
 const e0=new Set(strip(0,0));const deg=all.slice(1).filter(([x,y])=>strip(x,y).some(e=>e0.has(e))).length;
 assert.ok(deg<=20);graphs++;
 for(let trial=0;trial<45;trial++){
  const set=all.filter((_,i)=>trial===0||(rand()>>>28)<trial%16);let best=[];let total=0;
  for(const [cx,cy] of all){
   const eligible=set.map(([x,y])=>[mod(x-cx),mod(y-cy)]).filter(([x,y])=>x<=L-3&&y<=L-2);
   total+=eligible.length;if(eligible.length>best.length)best=eligible;
  }
  assert.equal(total,set.length*(L-2)*(L-1));
  assert.ok(best.length*L*L>=total);cuts++;
  best.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
  const pivots=new Map(best.map(([x,y],i)=>[bottom(x,y),i]));
  const measured=new Map(),loops=new Map(),priv=new Set(),v=new Map();
  for(const [i,[x,y]] of best.entries()){
   for(const e of strip(x,y)){
    if(pivots.has(e))assert.ok(pivots.get(e)>=i);
    measured.set(e,(measured.get(e)||0)+1);ordered++;
   }
   for(const z of [-1,1]){
    const ed=loop(x,y,z),outer=ed[3];
    assert.ok(!priv.has(outer));priv.add(outer);
    for(const e of ed)loops.set(e,(loops.get(e)||0)+1);
    for(const w of [vertex(x,y,z),vertex(x+1,y,z)])v.set(w,(v.get(w)||0)+1);
   }
  }
  for(const [,n] of measured){assert.ok(n<=6);inc++;}
  for(const [,n] of loops){assert.ok(n<=2);inc++;}
  for(const [,n] of v){assert.ok(n<=2);inc++;}
  for(const p of priv){assert.equal(loops.get(p),1);assert.ok(!measured.has(p));inc++;}
  for(const [e] of measured)if(loops.has(e)){assert.ok(pivots.has(e));assert.equal(loops.get(e),2);inc++;}
 }
}
console.log(JSON.stringify({ordered,inc,cuts,graphs}));
