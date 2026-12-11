import assert from 'node:assert/strict';
const span=(rows)=>{const s=new Set([0]);for(const r of rows)for(const y of [...s])s.add(y^r);return s;};
const expand=(rows,v)=>{const n=rows.length,p=[];for(let mask=0;mask<2**n;mask++){
  const list=[],inds=[];let w=1n,t=1n,charge=0;
  for(let i=0;i<n;i++)if(mask&(1<<i)){list.push(rows[i]);inds.push(i);w*=BigInt(v[i]);t*=BigInt(v[i]);charge^=rows[i];}else t*=BigInt(v[i]+2);
  p.push({mask,list,inds,s:span(list),w,t,charge});
}return p;};
const wt=({s,w},dim)=>w*(BigInt(2**dim)/BigInt(s.size));
const pair=(entries,dim,pred)=>entries.reduce(([a,b],e)=>{const c=wt(e,dim);return [a+(pred(e.s)?c:0n),b+c];},[0n,0n]);
const le=([a,b],[c,d])=>a*d<=c*b;
let rng=3491826531;const rand=n=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n;};
const two=()=>{const i=rand(4),j=(i+1+rand(3))%4;return (1<<i)|(1<<j);};
let checks=0,strict=0;
for(let trial=0;trial<160;trial++){
  const n=4+rand(6),rows=Array.from({length:n},()=>{const typ=rand(4),a=two(),b=two()<<4;return typ===0?0:typ===1?a:typ===2?b:a|b;}),v=Array.from({length:n},()=>1+rand(8));
  const entries=expand(rows,v);
  const target=(trial&1)?0x33:0x55;
  const a=pair(entries,8,s=>s.has(target));
  const px=pair(expand(rows.map(x=>x&15),v),8,s=>s.has(target&15));
  const py=pair(expand(rows.map(x=>x&240),v),8,s=>s.has(target&240));
  assert(le(a,px)&&le(a,py));if(a[0]*px[1]<px[0]*a[1]&&a[0]*py[1]<py[0]*a[1])strict++;
  const [num,den]=entries.reduce(([x,y],e)=>[x+(e.charge===target?e.t:0n),y+(e.charge===0?e.t:0n)],[0n,0n]);assert(a[0]*den===num*a[1]);
  let min=0n;
  for(const e of entries)if(e.charge===target&&e.s.size===2**e.inds.length)min+=e.t;
  const prod=v.reduce((x,y)=>x*BigInt(y+2),1n);
  assert(num*prod<=den*min);checks++;
}
const entries=expand([0xC3,0x3C],[3,5]);
assert(entries[3].s.has(0xC3)&&entries[3].s.has(0x3C)&&!entries[3].s.has(0x33));
assert(entries[3].list.map(x=>x&15).includes(3)&&entries[3].list.map(x=>x&240).includes(48));
assert(pair(entries,8,s=>s.has(0x33))[0]===0n);
assert(pair(expand([3,12],[3,5]),8,s=>s.has(3))[0]>0n);
assert(pair(expand([192,48],[3,5]),8,s=>s.has(48))[0]>0n);
for(let i=1;i<=40;i++){
  const beta=i,delta=0.4/Math.sqrt(beta),alpha=0.7/Math.sqrt(beta);
  const j=(2*beta*Math.cos(delta-delta)-2*beta*Math.cos(delta+delta))/2;
  assert(Math.abs(j-2*beta*Math.sin(delta)**2)<1e-13&&j>0);
  const f=beta*(Math.cos(alpha+delta)-Math.cos(alpha-delta));
  assert(Math.abs(f+2*beta*Math.sin(alpha)*Math.sin(delta))<1e-13&&Math.abs(f)>0.49);
}
console.log({jointComparisons:checks,strictAgainstBoth:strict,cartanAngleChecks:40});
