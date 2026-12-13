// Incidence on actual periodic cubical pages and exact/numerical bound checks.
const assert=(x,m)=>{if(!x)throw Error(m)},near=(a,b)=>Math.abs(a-b)<=3e-12*Math.max(1,Math.abs(a),Math.abs(b));
const counts={torusGeometries:0,plaquetteIncidences:0,characterSeries:0,conditionalMeans:0,rareEvents:0,weakFirstOrientations:0};
const rng=n=>Array.from({length:n},(_,i)=>i);
for(const L of [[9,8,10,11],[10,9,12,7],[17,12,8,9],[19,17,13,8]]){
 for(const t0 of [0,2,L[0]-3]){
  const root=[t0,0,1,2],set=new Set();
  const gid=(x,d)=>x.join('/')+':'+d;
  const e=(x,d)=>x.map((v,i)=>i===d?(v+1)%L[i]:v);
  for(let d=0;d<4;d++)for(let j=2;j<=Math.floor(L[d]/2)+1;j++){
   const x=root.slice();x[d]=(x[d]+j)%L[d];
   assert(x.some((v,i)=>v!==root[i])&&e(x,d).some((v,i)=>v!==root[i]),"no active root edge");
   set.add(gid(x,d));
  }
  for(const t of rng(L[0]))for(const x of rng(L[1]))for(const y of rng(L[2]))for(const z of rng(L[3])){
   const r=[t,x,y,z];
   for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const f=[gid(r,i),gid(e(r,i),j),gid(e(r,j),i),gid(r,j)];
    assert(f.filter(v=>set.has(v)).length<=1,"no original plaquette couples selected segments");
    counts.plaquetteIncidences++;
   }
  }counts.torusGeometries++;
 }
}
for(const q of [.002,.01,.05,.1,.2,.3,.43]) {
 const d=(1+q)/(1-q)**3-1,sum=rng(256).reduce((a,j)=>a+(j+2)**2*q**(j+1),0);
 assert(near(d,sum),"uniform Peter-Weyl l1 bound");
 counts.characterSeries++;
}
for(const eps of [.001,.005,.01,.09,.3]){
 // Exact joint mixture fixture with a deliberately rare coordinate and retained means.
 const stateWeights=[.15,.2,.65],F=[-2,4,1],G=[5,2,-3],mean=v=>v.reduce((s,x,i)=>s+x*stateWeights[i],0);
 for(const rare of [1e-13,1e-10,1e-4,.1,.3]){
  const p=F.map((_,i)=>[1+eps*(i-1),1-eps*(i-1)*rare/(1-rare)]);
  const masses=[rare,1-rare],cols=[0,1].map(j=>p.map(x=>x[j]));
  assert(cols.flat().every(v=>Math.abs(v-1)<=eps+1e-12),"reference density guard");
  const caseMean=(data,j)=>mean(cols[j].map((v,i)=>v*data[i]))/mean(cols[j]);
  const err=v=>Math.sqrt(mean(v.map(x=>(x-mean(v))**2)));
  const cov=cols.reduce((s,c,j)=>s+masses[j]*mean(c)*(caseMean(F,j)-mean(F))*(caseMean(G,j)-mean(G)),0);
  assert(Math.abs(cov)<=eps**2/(1-eps)**2*err(F)*err(G)+1e-12,"original mixture bound");
  assert(Math.abs(caseMean(F,0)-mean(F))<=eps/(1-eps)*err(F)+1e-12,"no division by raw event probability");
  counts.conditionalMeans+=2;counts.rareEvents++;
 }
}
const C=(i,j)=>Number(i===j)*1.5+1/6-Number(i+j===5)*.5;
for(let i=0;i<6;i++)for(let j=0;j<6;j++){
 assert(near(C(i,j),i===j?5/3:i+j===5?-1/3:1/6),"known compact weak-first matrix");
 counts.weakFirstOrientations++;
}
assert(near(rng(6).reduce((x,i)=>x+rng(6).reduce((y,j)=>y+C(i,j),0),0)/4,3),"complete bare scalar weak-first contrast");
console.log(JSON.stringify(counts));
