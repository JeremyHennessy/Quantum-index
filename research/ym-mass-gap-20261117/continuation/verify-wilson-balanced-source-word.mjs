// node verify-wilson-balanced-source-word.mjs
import assert from 'node:assert/strict';
const tr=a=>a.reduce((s,x,i)=>s+x[i],0), tp=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const mul=(a,b)=>{const t=tp(b);return a.map(r=>t.map(c=>r.reduce((s,x,i)=>s+x*c[i],0)))};
const diag=(v)=>v.map((x,i)=>v.map((_,j)=>i===j?x:0));
function identity(n){return diag(Array(n).fill(1));}
function comp(n,s){const a=identity(n);
 for(let t=0;t<2*n;t++){
  const i=(3*t+1)%n,j=(i+1+(t%(n-1)))%n;
  const c=Math.cos(s*Math.sin(t+1)),d=Math.sin(s*Math.sin(t+1));
  for(let k=0;k<n;k++){const x=a[k][i],y=a[k][j];a[k][i]=c*x-d*y;a[k][j]=d*x+c*y;}
 }return a;
}
function s2(a){return Math.sqrt(a.reduce((s,r)=>s+r.reduce((z,x)=>z+x*x,0),0));}
function s4(a){const S=mul(tp(a),a);return tr(mul(S,S))**.25;}
const pow4=f=>{const f2=mul(f,f);return mul(f2,f2)};
let cutoff=0, moment=0, product=0, orbit=0;
for(const n of [7,12,19])for(const s of [.07,.13,.33,.69])for(const beta of [.1,.3,.8]){
 const U=comp(n,s),r=Array.from({length:n},(_,k)=>Math.exp(-beta*k*(k+2))),z=r.reduce((a,b)=>a+b);
 const R=mul(mul(U,diag(r.map(t=>t/z))),tp(U));
 const Q=mul(mul(U,diag(r.map(t=>(t/z)**.25))),tp(U));
 const W=comp(n,s/4);
 const f=r.map((_,i)=>r.map((_,j)=>i===j?i*(i+2)/4:Math.abs(i-j)===1?-.213:0));
 const g=r.map((_,i)=>r.map((_,j)=>i===j?.75*i*(i+2):Math.abs(i-j)===1?.47:0));
 for(let cap=1;cap<n-1;cap++){
  const cut=x=>x.map((r,i)=>r.map((v,j)=>i<=cap&&j<=cap?v:0));
  const fc=cut(f),gc=cut(g),d=f.map((r,i)=>r.map((v,j)=>v-fc[i][j])),e=g.map((r,i)=>r.map((v,j)=>v-gc[i][j]));
  for(const x of [d,e])for(let j=0;j<cap;j++)assert(x.every(r=>r[j]===0));
  cutoff+=2;
  for(const F of [f,g,fc,gc,d,e]){
   const y=tr(mul(R,pow4(F)));assert(s4(mul(F,Q))**4<=y+1e-8*(1+y));moment++;
  }
  const inv=a=>mul(mul(U,a),tp(U)), G=inv(g),GC=inv(gc),E=inv(e);
  const one=mul(mul(mul(mul(Q,f),W),G),Q),two=mul(mul(mul(mul(Q,fc),W),GC),Q);
  const mid=mul(mul(mul(mul(Q,d),W),G),Q),rem=mul(mul(mul(mul(Q,fc),W),E),Q);
  const dif=one.map((r,i)=>r.map((v,j)=>v-two[i][j]));
  assert(s2(mid)<=s4(mul(d,Q))*s4(mul(G,Q))+1e-8);
  assert(s2(rem)<=s4(mul(fc,Q))*s4(mul(E,Q))+1e-8);
  assert(s2(dif)<=s4(mul(d,Q))*s4(mul(G,Q))+s4(mul(fc,Q))*s4(mul(E,Q))+1e-8);product+=3;
  // Explicit thermal fourth-moment estimate for the rotated source sandwich.
  const y=tr(mul(R,pow4(G)));assert(s4(mul(G,Q))**4<=y+1e-8*(1+y));orbit++;
 }
}
console.log(JSON.stringify({cutoff,moment,product,orbit}));
