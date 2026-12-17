// Deterministic checks for thresholds, literal witness geometry and averaging.
const assert=(x,m)=>{if(!x)throw Error(m)};
const th=Math.PI/5,delta=1/20,h=39/10,eps=1/100;
const constants={internal:h*Math.cos(th)+2*Math.cos(2*th+delta),edge:h*Math.cos(th)+Math.cos(2*th+delta)-1,
 axisMargin:th-Math.asin(2/h),curvature:1-Math.cos(eps)};
assert(constants.internal>3&&constants.edge>2&&constants.axisMargin>0&&4*Math.cos(eps)>h&&3*eps<delta,"constants");
// Independently enumerate positive-oriented plaquette lower ends in the local line frame.
let disjoint=0;
for(const d of [0,1,2,3])for(const v of [0,1,2,3])if(d!==v)for(const r of [2,3,7,12])for(const J of [5,9,16]){
 const sides=[0,1,2,3].filter(i=>i!==d&&i!==v);
 const key=(i,w,side)=>{const x=[0,0,0,0];x[v]=i;x[w]+=side;return [Math.min(d,w),Math.max(d,w),...x].join(",")};
 const witnesses=(j)=>{const out=new Set();for(let i=j*r+1;i<(j+2)*r;i++){
  for(const w of sides)for(const s of [0,-1])out.add(key(i,w,s));
  if(i+1<(j+2)*r)out.add(key(i,v,0));
 }return out};
 const seen=new Set();for(let j=0;j<J;j+=3){const set=witnesses(j);
  assert(set.size===4*(2*r-1)+(2*r-2),"counts");
  for(const k of set){assert(!seen.has(k),"same witness in nonoverlapping block");seen.add(k);disjoint++;}
 }
}
// With non-independent bad-block distribution, expansion depends solely on joint subset probabilities.
// Two disjoint pairs deliberately correlated, each bad-marginal 1/5; use the valid common-subset bound p=1/2.
const atoms=[[0,16],[3,4],[12,4],[15,1]],p=1/2;
let product=0;
for(let mask=0;mask<16;mask++){
 const k=mask.toString(2).replaceAll("0","").length, joint=atoms.filter(([a])=>(a&mask)===mask).reduce((s,[,n])=>s+n,0)/25;
 assert(joint<=p**k,"subset bound");product+=joint/16;
}
const direct=atoms.reduce((sum,[a,n])=>sum+n/25*2**(-(4-a.toString(2).replaceAll("0","").length)),0);
assert(Math.abs(direct-product)<1e-12&&product<=((1+p)/2)**4,"averaging check");
console.log(JSON.stringify({constants,distinctBlockWitnessOccurrences:disjoint,correlatedAveraging:product}));
