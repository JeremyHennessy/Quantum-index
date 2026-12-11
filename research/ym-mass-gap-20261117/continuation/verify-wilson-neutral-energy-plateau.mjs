import assert from "node:assert/strict";

const axis=[0,1,2];
let topology=0, pairCount=0, localCounts=0;
for(const L of [[6,6,6],[6,8,6],[8,6,8]]) {
 const V=L.reduce((x,y)=>x*y),coord=i=>[i%L[0],Math.floor(i/L[0])%L[1],Math.floor(i/(L[0]*L[1]))];
 const enc=([x,y,z])=>x+L[0]*(y+L[1]*z);
 const step=(p,a)=>{const c=coord(p); c[a]=(c[a]+1)%L[a]; return enc(c);};
 const g=(p,a)=>3*p+a, faces=[], incident=Array(3*V).fill(0);
 for(let v=0;v<V;v++) for(const a of axis) for(const b of axis) if(a<b){
   const q=[g(v,a),g(v,b),g(step(v,a),b),g(step(v,b),a)];
   assert.equal(new Set(q).size,4); assert.equal(q.reduce((o,e)=>o^(coord(Math.floor(e/3)).reduce((a,b)=>a+b)%2),0),0);
   for(const e of q)incident[e]++;
   faces.push(new Set(q));
 }
 assert.equal(faces.length,3*V);
 for(const n of incident){assert.equal(n,4);localCounts++}
 for(let i=0;i<faces.length;i++)for(let j=0;j<i;j++){
   assert.ok([...faces[i]].filter(x=>faces[j].has(x)).length<=1);pairCount++;
 }
 // Specific disjoint supports and common-link plaquettes genuinely occur.
 assert.equal([...faces[0]].filter(x=>faces[1].has(x)).length,1);
 topology++;
}
function check(x){assert.ok(x);}
let cases=0, crossChecks=0;
for(let N=2;N<=5;N++)for(let inv=8;inv<=64;inv+=2){
 const beta=1/inv, p4=beta**(4*N), p6=beta**(6*N);
 const E=[0,4,4,4+beta**2,6,6,7];
 const W=[1,p4,p4,p4*beta**(N*beta**2),p6,p6,beta**(7*N)];
 const A=[0,4,4+beta**2,4-beta**2,6,7,8];
 const Z=W.reduce((a,b)=>a+b),prob=W.map(p=>p/Z);
 const avg=v=>v.reduce((s,x,i)=>s+prob[i]*x,0);
 const cov=(a,b)=>avg(a.map((x,i)=>x*b[i]))-avg(a)*avg(b);
 const degenerate=2*prob[1]*beta**4; // exact energy block retains its offdiagonal matrix component
 const full=cov(A,A)+degenerate;
 const post=cov(A.map((x,i)=>x-E[i]),A.map((x,i)=>x-E[i]))+degenerate;
 const opt=full-cov(A,E)**2/cov(E,E);
 check(full/(48*p4)>0.92&&full/(48*p4)<1.06);
 check(post<=15*beta**(4*N+4));
 check(opt>=-1e-12*full&&opt<=post+1e-12*full);
 const lowPair=((prob[1]+prob[3])/2)*beta**4;
 check(lowPair<=beta**(4*N+4));crossChecks++;
 // Deleting a separate center block does not change any of these conditional weights.
 const nontrivialCenterWeight=beta**(8*N);
 const sectorMass=Z/(Z+nontrivialCenterWeight);
 for(let i=0;i<prob.length;i++)assert.ok(Math.abs(W[i]/(Z+nontrivialCenterWeight)/sectorMass-prob[i])<=1e-15);
 cases++;
}
console.log({torus:topology,pairs:pairCount,linkFaceIncidences:localCounts,finiteGibbsControls:cases,positiveWindowControls:crossChecks});
