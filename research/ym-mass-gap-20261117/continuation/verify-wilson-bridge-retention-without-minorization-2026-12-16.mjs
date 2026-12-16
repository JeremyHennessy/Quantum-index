import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++};
const n=4,A=[[0,1,0,-1],[-1,0,1,0],[0,-1,0,1],[1,0,-1,0]].map(r=>r.map(v=>v/128));
const eye=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j))),zero=eye.map(r=>r.map(()=>0));
const mul=(U,V)=>U.map(r=>V[0].map((_,j)=>r.reduce((s,v,i)=>s+v*V[i][j],0)));
const sum=(U,V)=>U.map((r,i)=>r.map((v,j)=>v+V[i][j]));
const raw=M=>M.flat().reduce((s,v)=>s+v,0);
const C=[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]];
for(const epsilon of [0,1/1024,1/64,1/8,1/4,1/2]){
 const Q=eye.map((r,i)=>r.map((v,j)=>(1-epsilon)*(v/2+(((i+1)%n===j||(j+1)%n===i)?1/4:0))+epsilon/n));
 const R=A.map((r,i)=>r.map((v,j)=>Q[i][j]===0?0:v/Q[i][j]));
 const PQ=C[4].map((_,l)=>Q.map((r,i)=>r.map((v,j)=>v*R[i][j]**l)));
 const w2=raw(PQ[2])/n,w4=raw(PQ[4])/n;
 let Mk=[eye,zero,zero,zero,zero];
 for(let k=1;k<=18;k++){
  Mk=C.map((bin,l)=>bin.reduce((acc,c,h)=>sum(acc,mul(Mk[h],PQ[l-h]).map(r=>r.map(v=>c*v))),zero));
  const m4=raw(Mk[4])/n;ok(m4<=16*k*k*w4+1e-14);
  ok(Math.abs(raw(Mk[2])/n-k*w2)<1e-12);
  const chi=Mk[0].flat().reduce((s,v)=>s+(v-1/n)**2,0);
  for(const gamma of [1/8,1/4,1/2,3/4,7/8]){
   let lo=0,hi=0,pbad=0,k2=0;
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const p=Mk[0][i][j],b=Mk[1][i][j];
    if(n*p<gamma){pbad+=p/n;lo+=p?b*b/(n*p):0}
    else hi+=b*b/(n*p);
    k2+=b*b;
   }
   ok(pbad<=gamma*chi/(1-gamma)**2+1e-13);
   ok(lo<=Math.sqrt(m4*pbad)+1e-14);
   ok(hi<=k2/gamma+1e-14);
   ok(lo+hi<=k2/gamma+4*k*Math.sqrt(w4*pbad)+1e-14);
   ok(lo+hi<=k*w2+1e-14);
  }
 }
}
// Exact tensor endpoint contrast follows from orthogonal product eigenvectors.
for(let sites=1;sites<=12;sites++)for(let k=1;k<=12;k++){
 const z=2**(-2*k);
 let t=1,b=1;
 for(let j=1;j<=sites;j++){b*=((sites-j+1)/j);t+=b*z**j}
 ok(Math.abs(t-(1+z)**sites)<1e-11);
}
console.log(JSON.stringify({checks}));