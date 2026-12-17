// Exact checks of plaquette character moments, separated packing, and trial debit.
let tests=0;
function check(v,msg){if(!v)throw Error(msg);tests++}
let v=[1n],c=1n;
for(let n=0;n<=70;n++){
 if(n%2===0){const k=BigInt(n/2);if(k)c=c*(4n*k-2n)/(k+1n); check(v[0]===c,'Clebsch–Gordan versus Catalan');}
 else check(v[0]===0n,'odd characters have no invariant');
 const w=Array(v.length+1).fill(0n);
 v.forEach((x,j)=>{w[j+1]+=x;if(j)w[j-1]+=x});v=w;
}
function id(x,y,z,L){return (z*L+y)*L+x}
for(let L=3;L<=22;L++){
 const marked=new Set, selected=new Set;
 for(let z=0;z<L;z++)for(let y=0;y+1<L;y+=2)for(let x=0;x+1<L;x+=2){
  selected.add(id(x,y,z,L));
  const V=[[x,y,z],[x+1,y,z],[x+1,y+1,z],[x,y+1,z]].map(s=>id(...s,L));
  for(const k of V)check(!marked.has(k),'vertex disjoint');
  V.forEach((k,i)=>{const j=V[(i+1)%4];marked.add(k);marked.add([k,j].sort((a,b)=>a-b).join(','))});
 }
 check(selected.size===L*Math.floor(L/2)**2 && 9*selected.size>=L**3,'packing density');
 for(let z=0;z<L;z++)for(let y=0;y<L;y++)for(let x=0;x<L;x++)for(const [j,k] of [[0,1],[0,2],[1,2]]){
  const x0=[x,y,z],step=(s,t)=>s.map((a,i)=>i===t?(a+1)%L:a);
  if(j===0&&k===1&&selected.has(id(...x0,L)))continue;
  const V=[x0,step(x0,j),step(step(x0,j),k),step(x0,k)].map(s=>id(...s,L));
  check(V.some((a,i)=>!marked.has([a,V[(i+1)%4]].sort((p,q)=>p-q).join(','))),'unmarked link for every other plaquette');
 }
}
// t=g/6 with g=p/q. Independently evaluate the two normalized trial entries.
for(let p=1n;p<=40n;p++)for(let q=1n;q<=40n;q++){
 const norm=36n*q*q+p*p;
 const A=3n*norm+6n*p*p;
 check((9n*q*q+p*p)*norm*norm>=A*A*q*q,'exact lower bound on optimized gain');
}
console.log(tests+' checks passed');
