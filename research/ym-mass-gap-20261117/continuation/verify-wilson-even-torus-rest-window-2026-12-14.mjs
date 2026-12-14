// Original even cubic tori: incidence, center parity, exact right-block discriminant.
// Run: node verify-wilson-even-torus-rest-window-2026-12-14.mjs
const must=(x,m)=>{if(!x)throw Error(m);};
const det=a=>a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0]);
const M=(c)=>c.map((x,i)=>c.map((y,j)=>i===j?-x*y:x*y));
const count={exactDiscriminants:0,torusFaces:0,faceNeighborChecks:0,centerFlipChecks:0,fourCycleCandidates:0,geometricFourCycles:0,exactScalarParityChecks:0,fourierEntries:0,blochModes:0,genericModes:0,faceModes:0,diagonalModes:0};
for(let x=0n;x<9n;x++)for(let y=0n;y<9n;y++)for(let z=0n;z<9n;z++){
 const c=[x,y,z],a=c.map(i=>i*i),T=a.reduce((s,x)=>s+x,0n),P=a[0]*a[1]*a[2],B=M(c);
 const tr=B.reduce((s,a,i)=>s+a[i],0n),t2=B.reduce((s,r,i)=>s+r.reduce((z,c,j)=>z+c*B[j][i],0n),0n);
 must(tr===-T&&t2===T*T&&det(B)===4n*P,"characteristic cubic");
 const [b,d,e]=a.toSorted((m,n)=>m<n?-1:m>n?1:0),s=d-b,t=e-b;
 must(T**3n-27n*P===9n*b*(s*s-s*t+t*t)+(s+t)**3n,"discriminant Schur debit");
 must(T**3n-27n*P>=e*t*t,"discriminant gap geometry");
 for(const j of [0,1,2])if(c[j]===0n){
  const rest=[0,1,2].filter(i=>i!==j),v=c.map((a,i)=>i===j?0n:c[rest.find(k=>k!==i)]);
  const image=B.map(row=>row.reduce((s,b,i)=>s+b*v[i],0n));must(image.every(g=>g===0n),"exact odd zero vector");
  const parity=c.map((_,i)=>i===j?1:-1);
  for(let u=0;u<3;u++)for(let v=0;v<3;v++){must(B[u][v]===BigInt(parity[u]*parity[v])*B[u][v],"exact reflection covariance");count.exactScalarParityChecks++;}
 }
 count.exactDiscriminants++;
}
function torus(L){
 const m=x=>(x%L+L)%L,period=(p,i,s=1)=>p.map((a,j)=>m(a+(i===j?s:0)));
 const key=(p,d)=>p.join(",")+";"+d,labels=[0,1,2],points=[];
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++)points.push([i,j,k]);
 const ps=[],es=new Map();for(const b of points)for(const d of labels)es.set(key(b,d),[]);
 function center(e,r){return e[0]*r[0]+e[1]*r[1]+e[2]*r[2];}
 function flip(b,d){return [b[1]+b[2],b[2],0][d]%2;}
 for(const b of points)for(const n of labels){
   const [i,j]=labels.filter(q=>q!==n),edges=[[b,i],[period(b,j),i],[b,j],[period(b,i),j]],p={b,n,edges};
   must(new Set(edges.map(([s,d])=>key(s,d))).size===4,"face repeated edge");
   must(edges.reduce((x,[s,d])=>x+flip(s,d),0)%2===1,"periodic center flip");
   const h=ps.push(p)-1;for(const [s,d] of edges)es.get(key(s,d)).push(h);
   count.centerFlipChecks++;
 }
 for(const [i,p] of ps.entries()){const nbr=new Set;
  for(const [b,d] of p.edges){const row=es.get(key(b,d));must(row.length===4&&row.includes(i),"4 incident faces");
   for(const l of row)if(l!==i){must(!nbr.has(l),"shared two links");nbr.add(l);count.faceNeighborChecks++;}
  }must(nbr.size===12,"12 distinct neighbors");count.torusFaces++;
 }
 // Walk at the origin; simple four-cycles can be translated from one of these.
 const dir=labels.flatMap(i=>[[i,1],[i,-1]]);
 for(const u of dir)for(const v of dir)for(const w of dir)for(const z of dir){
  let cur=[0,0,0],seen=new Set([cur.join(",")]),ok=true;
  for(const [j,d] of [u,v,w]){cur=period(cur,j,d);if(seen.has(cur.join(",")))ok=false;seen.add(cur.join(","));}
  count.fourCycleCandidates++;
  if(ok&&period(cur,z[0],z[1]).every(x=>x===0)){must(new Set([u[0],v[0],w[0],z[0]]).size===2&&u[0]===w[0]&&v[0]===z[0]&&u[1]===-w[1]&&v[1]===-z[1],"nonplaquette 4-cycle");count.geometricFourCycles++;}
 }
 const fold=x=>Math.min(x,L-x),rad=r=>2*Math.PI*(r>L/2?r-L:r)/L;
 for(const raw of points){
  const k=raw.map(rad),c=k.map(x=>2*Math.cos(x/2)),a=c.map(x=>x*x),T=a.reduce((s,x)=>s+x,0);
  for(const d of labels)for(const o of labels){
   const q=es.get(key([0,0,0],d)).map(h=>ps[h]).filter(p=>p.n===o);
   let real=0,imag=0;for(const p of q){
    const dx=p.b.map((r,l)=>{const w=r+(p.n===l?0:0.5)-(d===l?0.5:0);return w>L/2?w-L:w;});
    const t=center(k,dx);real+=Math.cos(t);imag+=Math.sin(t);
   }
   const want=o===d?0:c[labels.find(j=>j!==d&&j!==o)];must(Math.abs(real-want)<1e-12&&Math.abs(imag)<1e-12,"incidence Bloch symbol");count.fourierEntries++;
  }
  const fs=raw.map(fold),zeros=fs.filter(x=>x===L/2).length,equal=fs.every(x=>x===fs[0]);
  if(zeros){count.faceModes++;
   for(let i=0;i<3;i++)if(fs[i]===L/2){const parity=labels.map(o=>o===i?1:-1);for(const o of labels){
    const midpoint=0.5*(o!==i);must(Math.abs(Math.cos(2*Math.PI*midpoint)-parity[o])<1e-12,"exact geometric reflection sign");
   }}
  }else if(equal){count.diagonalModes++;}
  else{
   count.genericModes++;
   const P=a.reduce((s,x)=>s*x,1),A=Math.acos(Math.max(-1,Math.min(1,54*P/(T*T*T)-1)));
   const ev=labels.map(j=>(2*T/3)*Math.cos((A+2*Math.PI*j)/3)-T/3).sort((a,b)=>a-b);
   must(Math.min(ev[1]-ev[0],ev[2]-ev[1])>=8/(25*L**2)-1e-9,"grid energy gap debit");
  }
  count.blochModes++;
 }
}
for(const L of [6,8,10,12])torus(L);
console.log(JSON.stringify(count));
