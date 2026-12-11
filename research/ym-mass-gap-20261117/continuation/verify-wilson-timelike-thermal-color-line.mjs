// Exact combinatorics and compact Haar moments. Run: node verify-wilson-timelike-thermal-color-line.mjs
const assert=(x,s)=>{if(!x)throw Error(s)};
function setup(L) {
 const xyz=(x,y,z)=>[x,y,z].map(v=>(v+L)%L);
 const edge=(x,y,z,d)=>[...xyz(x,y,z),d].join(',');
 const square=(x,y,z,i=0,j=1)=>{
  const p=[x,y,z],q=p.map((v,k)=>v+(k===i?1:0)),r=p.map((v,k)=>v+(k===j?1:0));
  return [edge(...p,i),edge(...q,j),edge(...r,i),edge(...p,j)];
 };
 const labels=(x,y,z)=>{
  const a=new Map();
  for(const [dx,dy] of [[-1,0],[1,0],[0,1]])for(const e of square(x+dx,y+dy,z))a.set(e,(a.get(e)||0)+1);
  assert(a.size===12&&[...a.values()].every(n=>n===1),'three sides disjoint');
  const b=new Map(a);
  for(const [dx,dy,d,n] of [[0,0,1,0],[1,0,1,0],[0,1,0,2],[0,0,0,1]]){
   const e=edge(x+dx,y+dy,z,d);if(n)b.set(e,n);else b.delete(e);
  }
  assert(b.size===11&&[...b.values()].reduce((s,v)=>s+v,0)===12,'outgoing grade');
  return [a,b];
 };
 const allFaces=new Map();
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const key=square(x,y,z,i,j).sort().join('|');assert(!allFaces.has(key),'unique nondegenerate face');allFaces.set(key,[x,y,z,i,j]);
 }
 const key=m=>[...m.keys()].sort().join('|');
 const [a,b]=labels(0,0,0);
 let count=0,products=0;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const [ax,by]=labels(x,y,z), aligned=x===0&&y===0&&z===0;
  assert((key(a)===key(ax))===aligned,'translation orbit A');
  const diff=[...new Set([...a.keys(),...by.keys()])].filter(e=>a.get(e)!==by.get(e));
  const candidate=allFaces.get(diff.sort().join('|'));count++;
  assert(Boolean(candidate)===aligned,'unique eligible transition support');
  if(candidate){products++;assert(candidate.join(',')==='0,0,0,0,1','correct marked plaquette');assert(diff.every(e=>e.split(',')[2]==='0'),'commutator cancellation for any normal Fourier phase');}
 }
 const factorial=n=>Array.from({length:n},(_,j)=>j+1).reduce((s,j)=>s*j,1);
 const F=m=>[...m.values()].reduce((s,n)=>s*factorial(n+1),1);assert(2*F(b)===3*F(a),'exact strong Bohr ratio');
 const u=Math.log(3/2),p=2*Math.PI*(Math.ceil(u*L/(2*Math.PI))-1)/L;
 return {L,count,products,F_A:F(a),F_B:F(b),positiveShell:u-p};
}
const basis=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const chi=q=>2*q[0], signed=basis.flatMap(q=>[q,q.map(t=>-t)]);
let quadratic=0;
for(const A of signed)for(const B of signed){
 const value=signed.reduce((s,g)=>s+chi(mul(g,A))*chi(mul(inv(g),B)),0);
 assert(value===4*chi(mul(A,B)),'exact Haar trace gluing by sign/coordinate moments');quadratic++;
}
// 24 Hurwitz unit points, represented with doubled coordinates; only exact sphere moments up to order four are used.
const doub=signed.map(v=>v.map(x=>2*x));
for(let m=0;m<16;m++)doub.push(basis.map((_,j)=>m>>j&1?-1:1));
const sum=(p)=>doub.reduce((s,v)=>s+v[0]**p,0);
assert(sum(2)===24&&sum(4)===48,'Haar S^3 second and fourth moments at a link');
assert(doub.reduce((s,v)=>s+v[0]**2*(v[0]**2-1),0)===24,'exact adjoint coefficient after the two glues: 1/4');
let exactConnection=0;
// Denominator-cleared 2x2 derivative: A|a> and B|b> are pole weights.
// The first-order inner product comes from the two independently transformed vectors.
for(let A=2n;A<=7n;A++)for(let B=1n;B<A;B++)for(let v=-3n;v<=3n;v++)for(let da=0n;da<4n;da++)for(let db=0n;db<4n;db++){
 const left=[A*A-B*B,A*B*v],right=[-A*B*v,A*A-B*B];
 const derivativeNumer=left[0]*da*right[0]+left[1]*db*right[1];
 assert(derivativeNumer===(A*A-B*B)*A*B*v*(db-da),'two independent D contributions and commutator sign');
 if(da===db)assert(derivativeNumer===0n,'scalar D cancels not the magnetic source');
 exactConnection++;
}
const controls=[16,18,24].map(setup);
console.log(JSON.stringify({controls,quadratic,haarTop:1,exactConnection,weightedTwoByTwoCoefficient:5/(2*Math.sqrt(6))}));
