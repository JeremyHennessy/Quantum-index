import assert from 'node:assert/strict';
// Costs measured in half-powers of z (unit z^(1/2)); no floating arithmetic.
const eps=3, perturb=4, remainder=6, guard=1/4;
const Iprimary=Math.min(2*eps,perturb+eps,2*perturb,remainder);
const Isecondary=Math.min(eps,perturb);
const paid={primary:Iprimary+2,secondary:Isecondary+4,staticSecondaryDrift:4+remainder-eps,
 cubicZeroDrift:6+perturb-eps,sourceRemainder:8};
assert.deepEqual(paid,{primary:8,secondary:7,staticSecondaryDrift:7,cubicZeroDrift:7,sourceRemainder:8});
for(const q of Object.values(paid))assert.ok(q>6);
const gaussianSliceTimesSquare=eps+2*6;assert.equal(gaussianSliceTimesSquare,15);
for(let m=1;m<=12;m++){const tailDegree=8+4*m;assert.equal(tailDegree*guard-2,m);}
// The only aligned face modes are actual directed circulations. Verify
// the required support gap and divergence on every signed strip tuple.
const L=8,ix=(x,y)=>((x+L)%L)+L*((y+L)%L);
const point=i=>[i%L,Math.floor(i/L)];
const head=(i,j)=>{const [x,y]=point(i);return j===0?ix(x+1,y):ix(x,y+1);};
function face(x,y){
 const i=ix(x,y),a=head(i,0),b=head(i,1);
 return [[2*i,1],[2*a+1,1],[2*b,-1],[2*i+1,-1]];
}
function sum(fs,sgn){const v=new Map();for(let i=0;i<fs.length;i++)for(const [k,x] of fs[i])v.set(k,(v.get(k)||0)+sgn[i]*x);return [...v].filter(([,x])=>x);}
let tests=0;
for(let x=0;x<L;x++)for(let y=0;y<L;y++){
 const fs=[face(x,y),face(x+1,y),face(x+2,y)];
 const k=sum(fs,[1,1,1]);assert.equal(k.length,8);
 for(let m=0;m<8;m++){
  const sign=[0,1,2].map(i=>m&(1<<i)?-1:1);
  const h=sum(fs,sign);assert.ok(h.reduce((a,[,v])=>a+Math.abs(v),0)<=12);
  const div=new Int16Array(L*L);
  for(const [e,v] of h){const i=e>>1;div[i]+=v;div[head(i,e&1)]-=v;}
  assert.ok(div.every(x=>x===0));
  const hk=new Map(h), parallel=h.length===8&&k.every(([i,v])=>hk.get(i)===sign[0]*v);
  assert.equal(parallel,m===0||m===7);++tests;
 }
}
console.log(JSON.stringify({bookkeeping:paid,weightedNormExponent:gaussianSliceTimesSquare/2,orientedChecks:tests,tailChecks:12}));