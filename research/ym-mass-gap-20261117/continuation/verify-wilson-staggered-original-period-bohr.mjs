import assert from "node:assert/strict";
const stats={periodicPages:0,periodicFaces:0,boundaryAliasControls:0,originalTraceIdentities:0,forwardBandBounds:0,thermalMomentBounds:0,hiddenSpectatorChecks:0};
function world(L,N,s,stagger=true){
 let max=0;
 const edge=(x,y,z,t,i)=>[x,y,z,t,i].join(":");
 const selected=new Set();
 const near=(s===1||s===N-1);
 for(let x=1;x<L-1;x++){
  if(!near||!stagger||x%2===0)selected.add(edge(x,1,1,0,0));
  if(!near||!stagger||x%2===1)selected.add(edge(x,1,1,s,0));
 }
 function shift(x,d){const a=x.slice();a[d]=(a[d]+1)%(d===3?N:L);return a;}
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let t=0;t<N;t++){
  const p=[x,y,z,t];
  for(let d=0;d<4;d++)for(let i=d+1;i<4;i++){
   const face=[edge(...p,d),edge(...shift(p,d),i),edge(...shift(p,i),d),edge(...p,i)];
   max=Math.max(max,face.filter(x=>selected.has(x)).length);
   if(stagger)stats.periodicFaces++;
  }
 }
 if(stagger){assert.equal(max,1);stats.periodicPages++;}
 else{assert.equal(max,2);stats.boundaryAliasControls++;}
}
for(const L of [6,8,10])for(const N of [4,6,8]){
 for(const s of [...new Set([1,2,N/2,N-2,N-1])])world(L,N,s);
 world(L,N,1,false);world(L,N,N-1,false);
}
const h=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]].map(row=>row.map(BigInt));
const d0=[8n,4n,2n,1n], ev=d0.map(d=>4n*d);
const arr=fn=>h.map((row,i)=>row.map((_,j)=>fn(i,j)));
const sum=x=>x.reduce((a,b)=>a+b,0n);
const times=(x,y)=>arr((i,j)=>sum(x[i].map((v,k)=>v*y[k][j])));
const T=arr((i,j)=>sum(d0.map((d,k)=>d*h[i][k]*h[j][k])));
assert(T.every(row=>row.every(x=>x>0n)));
const powers=[arr((i,j)=>i===j?1n:0n)];
while(powers.length<=16)powers.push(times(powers.at(-1),T));
const tr=x=>sum(x.map((r,i)=>r[i]));
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){
 const f=[a,b,c,-a-b-c].map(BigInt);
 const D=arr((i,j)=>i===j?f[i]:0n);
 const S=times(times(h,D),h);
 // Entries of S are four times the observable's eigenbasis entries.
 const eq=(n,s,band)=>sum(ev.flatMap((li,i)=>ev.map((lj,j)=>{
  if(band!==null && (j<=i || j-i>band))return 0n;
  return li**BigInt(n-s)*lj**BigInt(s)*S[i][j]**2n;
 })));
 for(const N of [4,8,16])for(let s=1;s<N;s++){
  const cycle=tr(times(times(times(powers[N-s],D),powers[s]),D));
  const W=eq(N,s,null);
  assert.equal(16n*cycle,W);stats.originalTraceIdentities++;
  assert(W<=eq(N,0,null));stats.thermalMomentBounds++;
  for(let m=1;m<=3;m++){
   const forward=eq(N,0,m);
   assert(forward<=2n**BigInt(s*m)*W);stats.forwardBandBounds++;
  }
 }
}
// Tensor spectator: a literal four-state sum, not only a symbolic factorization.
const B=[[2n,3n],[3n,4n]], base=[2n,1n];
for(let N=2;N<=16;N++)for(let num=2;num<=17;num++){
 const p=BigInt(N),cut=BigInt(Math.floor(N/2));
 const slow=[BigInt(num+1),BigInt(num)];
 const z0=sum(base.map(x=>x**p)), zSlow=sum(slow.map(x=>x**p));
 const zBoth=sum(base.flatMap(a=>slow.map(b=>(a*b)**p)));
 const only=sum(base.flatMap((a,i)=>base.map((b,j)=>a**(p-cut)*b**cut*B[i][j]**2n)));
 let all=0n, hidden=0n;
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  const w=(base[i]*slow[a])**(p-cut)*(base[j]*slow[b])**cut;
  if(a===b)all+=w*B[i][j]**2n;
  if(i===j&&a===0&&b===1)hidden+=(base[i]*slow[a])**p;
 }
 assert.equal(zBoth,z0*zSlow);assert.equal(all*z0,only*zBoth);
 assert.equal(hidden*zSlow,slow[0]**p*zBoth);assert(hidden>0n);
 stats.hiddenSpectatorChecks++;
}
console.log(JSON.stringify(stats));
