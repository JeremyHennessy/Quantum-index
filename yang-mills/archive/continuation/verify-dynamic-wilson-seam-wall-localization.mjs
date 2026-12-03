import assert from 'node:assert/strict';
let seed=5931,faces=0,reconstructions=0,binomial=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>28)&1;
for(const n of [3,4,5,6]){
 const M=n**3,step=(v,k)=>{const base=n**k;return v+base*((Math.floor(v/base)%n===n-1)?1-n:1);};
 for(let j=0;j<180;j++){
  const s=Array.from({length:M},rand),d=s.map((_,v)=>[0,1,2].map(k=>s[v]^s[step(v,k)]));
  for(let v=0;v<M;v++)for(let k=0;k<3;k++)for(let l=k+1;l<3;l++){
    assert.equal(d[v][k]^d[step(v,k)][l]^d[step(v,l)][k]^d[v][l],0);faces++;
  }
  const r=new Array(M);r[0]=0;const q=[0];
  for(let k=0;k<q.length;k++)for(let l=0;l<3;l++){
   const v=q[k],w=step(v,l),value=r[v]^d[v][l];
   if(r[w]===undefined){r[w]=value;q.push(w);}else assert.equal(r[w],value);
  }
  assert.equal(q.length,M);assert(r.every((x,i)=>x===(s[i]^s[0])));reconstructions++;
 }
}
for(let m=1;m<=80;m++)for(const p of [.00001,.003,.04])for(const z of [.3,1.1]){
 let choose=1,ans=0;
 for(let j=1;j<=m;j++){choose*=((m-j+1)/j);ans+=choose*(p*Math.expm1(z))**j;}
 assert(Math.abs(ans-Math.expm1(m*Math.log1p(p*Math.expm1(z))))<1e-12*(1+ans));binomial++;
}
console.log({closedFaces:faces,zeroCochainRecoveries:reconstructions,factorialMomentChecks:binomial});
