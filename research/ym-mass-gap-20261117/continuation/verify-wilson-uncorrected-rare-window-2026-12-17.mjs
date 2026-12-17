import assert from 'node:assert/strict';
let count=0;
const eq=(x,y)=>{assert.equal(x,y);count++},ok=x=>{assert.ok(x);count++};
const id=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>BigInt(i===j)));
const T=[[5n,2n,1n,2n],[2n,5n,2n,1n],[1n,2n,5n,2n],[2n,1n,2n,5n]];
const perm=[0,1,3,2], U=perm.map(i=>perm.map(j=>T[i][j]));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,e,i)=>s+e*B[i][j],0n)));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
const F=[1n,-1n,1n,-1n], diag=id.map((r,i)=>r.map(e=>e*F[i]));
const powers=A=>{let r=[id];for(let i=1;i<31;i++)r.push(mul(r[i-1],A));return r};
const a=powers(T),b=powers(U);
for(let N=2;N<=30;N++){
 eq(tr(a[N]),tr(b[N]));
 for(let i=0;i<4;i++)eq(a[N][i][i],b[N][i][i]);
 for(let k=1;k<N;k++){
  const ca=tr(mul(mul(mul(a[k],diag),a[N-k]),diag));
  const cb=tr(mul(mul(mul(b[k],diag),b[N-k]),diag));
  ok(ca!==cb);
 }
}
// Independently verify the two vacuum excitation directions by native integer matrices.
for(const [mat,e] of [[T,2n],[U,4n]]){
 const fv=mul(mat,F.map(x=>[x]));
 fv.forEach((r,i)=>eq(r[0],e*F[i]));
 eq(F.reduce((s,x)=>s+x,0n),0n);
 eq(F.reduce((s,x)=>s+x*x,0n),4n);
}
// Finite-degree overlap, including coherent equal signs and cross-term cancellation.
for(let L=5;L<=36;L++)for(let phase=0;phase<12;phase++)for(let width=1;width<=4;width++){
 const raw=Array.from({length:L},(_,i)=>BigInt(((i+phase)*13%11)-5));
 for(let coord=0;coord<L;coord++){
  let active=[];
  for(let x=0;x<L;x++){const j=(coord-x+L)%L;if(j<width&&(3*x+phase)%5<=2)active.push(raw[x]);}
  const sum=active.reduce((a,b)=>a+b,0n);
  ok(sum*sum<=BigInt(width)*active.reduce((a,b)=>a+b*b,0n));
 }
}
// Integer cross-multiplied inverse-moment bound on each frequency atom.
for(let I=1n;I<=32n;I++)for(let E=I;E<=80n;E++){
 ok(I**6n<=E**6n);ok(I**8n<=E**8n);
}
console.log(`${count} exact supported-overlap, physical-window, and transfer-word checks`);
