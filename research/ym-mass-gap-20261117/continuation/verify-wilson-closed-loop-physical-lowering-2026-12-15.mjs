// Exact topology, boundary-charge and KMS controls for the closed-loop source filter.
const ok=(v,s)=>{if(!v)throw Error(s)};
const L=8,V=L**3;
const id=(i,j,k)=>((k%L+L)%L)*L*L+((j%L+L)%L)*L+((i%L+L)%L);
const vertex=x=>[x%L,Math.floor(x/L)%L,Math.floor(x/L/L)];
const next=x=>{let a=vertex(x);return [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]].map(([k,d])=>{let y=a.slice();y[k]+=d;return id(...y);});};
const ek=(i,j)=>Math.min(i,j)*V+Math.max(i,j);
const loops=new Map();
for(let a=0;a<V;a++){
 const visit=p=>{
  const x=p.at(-1);
  if(p.length===6){
   if(!next(x).includes(a)||p[1]>x)return;
   const edges=p.map((x,i)=>ek(x,p[(i+1)%6])).sort((x,y)=>x-y);
   loops.set(edges.join(','),edges);
   return;
  }
  for(const y of next(x))if(y>a&&!p.includes(y))visit([...p,y]);
 };
 visit([a]);
}
ok(loops.size===22*V,'full K=9 simple loop census');
const shape=(ps)=>ps.map(([a,b])=>ek(id(...a),id(...b)));
const supports=[
 shape([[[0,0,0],[1,0,0]]]),
 shape([[[0,0,0],[1,0,0]],[[1,0,0],[1,1,0]],[[0,1,0],[1,1,0]],[[0,0,0],[0,1,0]]]),
 shape([[[0,0,0],[1,0,0]],[[0,0,0],[0,0,1]],[[2,0,0],[2,1,0]]])
];
let pairChecks=0,outsideChargeControls=0;
for(const x of supports){
 const X=new Set(x);const collar=new Set(x.flatMap(e=>[Math.floor(e/V),e%V]));
 for(let k=0;k<6;k++)for(const a of [...collar])for(const b of next(a))collar.add(b);
 const bins=new Map();
 for(const e of loops.values()){
  const outside=e.filter(a=>!X.has(a)),s=outside.join(',');
  if(!bins.has(s))bins.set(s,[]);bins.get(s).push({e,hit:outside.length<6});
  if(outside.length===5)outsideChargeControls++; // global six-loop cuts to a charged one-edge restriction.
 }
 for(const bin of bins.values())for(const a of bin)for(const b of bin)if(a.hit||b.hit){
  ok(a.hit&&b.hit,'one loop cannot leave a different outside spin record');
  ok([...a.e,...b.e].every(x=>collar.has(Math.floor(x/V))&&collar.has(x%V)),'both loops in enlarged support');
  pairChecks++;
 }
}
ok(outsideChargeControls>0,'partial local support has actual boundary charge');
let transitions=0;
for(let m=2n;m<=41n;m++){
 // Rationally rotated vacuum v0=(c,s), excited v1=(-s,c).
 // A=|0><1| has genuine lowering matrix element c² and a bare virtual ground occupation s².
 const d=m*m+1n,c=m*m-1n,s=2n*m;
 ok(c*c+s*s===d*d,'rational orthogonal rotation');
 const groundOccupation=s*s,excitedOccupation=c*c;
 ok(groundOccupation>0n&&groundOccupation+excitedOccupation===d*d,'nonzero bare virtual occupancy');
 // Energy levels 0 and 6, weights 1 and t^6 for rational t=1/k:
 // D†D numerator c^4, DD† numerator c^4*k^6 over same denominator.
 const p0=[c*c,c*s,c*s,s*s],p1=[s*s,-c*s,-c*s,c*c],A=[0n,1n,0n,0n];
 const mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
 const tr=a=>a[0]+a[3],L=mul(mul(p0,A),p1),Ld=[L[0],L[2],L[1],L[3]];
 const qD=mul(Ld,L),pD=mul(L,Ld);
 ok(mul(L,p0).every(y=>y===0n)&&tr(mul(p0,mul([0n,0n,1n,0n],A)))>0n,'dressed and bare ground kernel split');
 for(let k=2n;k<=19n;k++){
  const rho=p0.map((r,i)=>r*k**6n+p1[i]),below=tr(mul(rho,qD)),above=tr(mul(rho,pD));
  ok(below>0n&&above===below*k**6n,'exact operator trace detailed balance');
  transitions++;
 }
}
console.log(JSON.stringify({sixLoops:loops.size,collarPairs:pairChecks,outsideChargeControls,thermalRotationTransitions:transitions}));
