// Node >=18. Exact compact SU(2) Haar projection arithmetic for the genuine period-seven strip.
const mod=(x,L)=>(x+L)%L;
function id(x,L){return (x[0]*L+x[1])*L+x[2];}
function shift(x,i,n,L){const z=x.slice();z[i]=mod(z[i]+n,L);return z;}
function loop(x,steps,L){let at=x;return steps.map(([i,n])=>{
 const next=shift(at,i,n,L),from=id(n===1?at:next,L),to=id(n===1?next:at,L),e=[3*from+i,n,from,to];at=next;return e;
});}
const axis=(i,n=1)=>[i,n];
function plaquette(x,i,j,L){return loop(x,[axis(i),axis(j),axis(i,-1),axis(j,-1)],L);}
const I=[2,0,0,0], C8=[],C24=[],D24=[];
for(let i=0;i<4;i++)for(const s of [-2,2]){const q=[0,0,0,0];q[i]=s;C8.push(q);C24.push(q);}
for(let j=0;j<16;j++)C24.push(Array.from({length:4},(_,i)=>j>>i&1?1:-1));
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(const a of [-1,1])for(const b of [-1,1]){const q=[0,0,0,0];q[i]=a;q[j]=b;D24.push(q);}
function qprod(x,y,sign){const [a,b,c,d]=x,[u,v,w,z]=y;return [a*u-sign*(b*v+c*w+d*z), b*u+sign*(a*v+c*z-d*w),c*u+sign*(a*w+d*v-b*z),d*u+sign*(a*z+b*w-c*v)];}
function ch2(path,choices){let q=[1,0,0,0];for(const [e,s] of path)q=qprod(q,choices.get(e),s);return q[0];}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){[x,y]=[y,x%y];}return x;}
function frac(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
const add=([a,b],[c,d])=>frac(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>frac(a*c,b*d);
const neg=([a,b])=>[-a,b];
const str=([a,b])=>a.toString()+"/"+b.toString();
const eq=(x,y)=>str(x)===str(y);
function assert(b,s){if(!b)throw Error(s);}
const pc=x=>{let k=0;while(x){x&=x-1;k++;}return k;};
let maxCycles=0,measurements=0;
function normAtLeast(paths,removed,alt){
 const edges=new Map(paths.flat().map(e=>[e[0],e])), choices=new Map();
 const parent=new Map();
 function root(x){while(parent.has(x))x=parent.get(x);return x;}
 const outside=[];
 for(const [e,_,a,b] of edges.values())if(!removed.has(e)){
   const aa=root(a),bb=root(b);
   if(aa!==bb){parent.set(aa,bb);choices.set(e,I);}else outside.push(e);
 }
 maxCycles=Math.max(maxCycles,outside.length);
 assert(outside.length<=3,"unexpected cycle degree");
 const deleted=[...removed],fac=2**(paths.length-1),cycleSet=new Set(outside);
 // D4 nodes have sqrt(2) normalization. Correct the squared integral by 2 per occurrence.
 const altPower=alt?paths.flat().filter(e=>cycleSet.has(e[0])).length:0;
 let sumSq=0n;
 function inside(k){
  if(k===deleted.length){let q=fac;for(const p of paths)q*=ch2(p,choices);return q;}
  const e=deleted[k];let a=0;
  for(const v of C8){choices.set(e,v);a+=inside(k+1);}
  return a;
 }
 function total(k){
  if(k===outside.length){const x=BigInt(inside(0));sumSq+=x*x;return;}
  const e=outside[k];for(const v of (alt?D24:C24)){choices.set(e,v);total(k+1);}
 }
 total(0);measurements++;
 // Each full term uses 12 links with multiplicity, each a quaternion integer divided by 2.
 assert(paths.reduce((n,p)=>n+p.length,0)===12,"loop coefficient denominator");
 return frac(sumSq*(1n<<BigInt(altPower)),(1n<<24n)*24n**BigInt(outside.length)*8n**BigInt(2*deleted.length));
}
function study(L,x,isA,alt=false){
 const right=shift(x,0,2,L),A=plaquette(x,0,1,L),C=plaquette(right,0,1,L);
 const B=loop(x,[axis(0),axis(0),axis(0),axis(1),axis(0,-1),axis(0,-1),axis(0,-1),axis(1,-1)],L);
 const psi=isA?[A,C]:[B],occupied=new Set(psi.flat().map(e=>e[0]));
 assert(occupied.size===8,"wrong support");
 const hist={},ledger={};let total=frac(0),entryCount=0;
 for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const p=plaquette([a,b,c],i,j,L),shared=p.map(e=>e[0]).filter(e=>occupied.has(e)),k=shared.length;
  hist[k]=(hist[k]??0)+1;entryCount++;
  if(k===0){total=add(total,frac(1,24));continue;}
  const G=[];
  for(let mask=0;mask<(1<<k);mask++)G.push(normAtLeast([p,...psi],new Set(shared.filter((_,i)=>mask>>i&1)),alt));
  let weight=frac(0), norm=frac(0), split={};
  for(let t=0;t<(1<<k);t++){
   let N=frac(0);
   for(let s=t;s<(1<<k);s++)if((s&t)===t)N=add(N,pc(s^t)%2?neg(G[s]):G[s]);
   assert(N[0]>=0n,"negative exact projector weight");norm=add(norm,N);
   const d=12-6*k+8*(k-pc(t));split[d]=add(split[d]??frac(0),N);
   if(d!==0)weight=add(weight,mul(frac(2,d),N));
  }
  assert(eq(norm,G[0]),"projection normalization");
  const key=String(k)+" "+Object.entries(split).sort((a,b)=>Number(a[0])-Number(b[0])).map(([d,x])=>d+":"+str(x)).join(" ");
  const got=ledger[key]??{count:0,return:str(weight)};got.count++;ledger[key]=got;total=add(total,weight);
 }
 assert(entryCount===3*L**3,"count");
 return {hist,ledger,total,q:total.map(x=>x.toString())};
}
const A=study(7,[1,1,1],true), B=study(7,[1,1,1],false);
const Aa=study(7,[6,5,3],true),Bb=study(7,[6,5,3],false);
assert(eq(A.total,Aa.total)&&eq(B.total,Bb.total),"periodic translation");
assert(JSON.stringify(A.hist)===JSON.stringify(Aa.hist)&&JSON.stringify(B.hist)===JSON.stringify(Bb.hist),"translated histograms");
const Ac=study(7,[0,1,0],true,true),Bc=study(7,[0,1,0],false,true);
assert(eq(A.total,Ac.total)&&eq(B.total,Bc.total),"independent degree-four D4 rule");
assert(JSON.stringify(A.ledger)===JSON.stringify(Ac.ledger)&&JSON.stringify(B.ledger)===JSON.stringify(Bc.ledger),"exact independent channel frequencies");
const raw=add(B.total,neg(A.total)), residual=add(raw,frac(-3));
assert(eq(raw,frac(19,420))&&eq(residual,frac(-1241,420)),"independent collapsed return sum");
console.log(JSON.stringify({A:{hist:A.hist,ledger:A.ledger,cost:str(A.total)},B:{hist:B.hist,ledger:B.ledger,cost:str(B.total)},raw:str(raw),residual:str(residual),maxCycles,measurements,rotatedSquared:str(mul(mul(residual,residual),frac(1,580)))}));
