import assert from 'node:assert/strict';
const arr=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const I=n=>arr(n,(i,j)=>i===j?1n:0n);
const mm=(A,B)=>arr(A.length,(i,j)=>A[i].reduce((s,a,k)=>s+a*B[k][j],0n));
const tm=A=>arr(A.length,(i,j)=>A[j][i]), tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
const scale=(A,c)=>A.map(r=>r.map(x=>c*x));
const plus=(A,B)=>arr(A.length,(i,j)=>A[i][j]+B[i][j]);
const prod=seq=>seq.reduce(mm,I(seq[0].length));
const pow=(A,n)=>prod([I(A.length),...Array(n).fill(A)]);
const abs=x=>x>=0n?x:-x;
function lists(opts,n,pass,acc=[]){if(!n)return pass(acc);for(const i of opts)lists(opts,n-1,pass,[...acc,i]);}
const P0=[[25n,0n],[0n,0n]],P1=[[9n,12n],[12n,16n]],P2=[[9n,-12n],[-12n,16n]], P3=scale(I(2),25n);
const pool=[P0,P1,P2,P3,scale(I(2),0n)], checks={unequalTrace:0,sameProduct:0,layers:0,negativeHistory:0,tileClass:0};
for(const R of [[[2n,1n],[1n,3n]],[[3n,-2n],[1n,2n]],[[1n,-1n],[-2n,3n]]]){
 const A=mm(R,tm(R)),Bs=pool.map(P=>mm(tm(R),mm(P,R)));
 for(const N of [3,4,6]){
   for(const i of [0,1,2,3,4]){
    assert.equal(tr(pow(mm(pool[i],A),N)),tr(pow(Bs[i],N)));checks.sameProduct++;
    assert.ok(tr(pow(Bs[i],N))<=tr(pow(Bs[3],N)));checks.sameProduct++;
   }
   const totals=Bs.map(B=>tr(pow(B,N)));
   lists([0,1,2,3,4],N,ls=>{
    const x=tr(prod(ls.map(i=>Bs[i])));
    const v=ls.reduce((a,i)=>a*totals[i],1n);
    assert.ok(abs(x)**BigInt(N)<=v);checks.unequalTrace++;
   });
 }
 for(const arcs of [[1,1,1],[1,2,5],[4,1,3],[2,2,4]]){
  const Us=arcs.map(g=>pow(A,g));
  for(const multip of [[0,1,3],[3,4,2],[2,2,4],[1,4,2]]){
   const raw=[[P0,plus(P3,scale(P0,-1n))],[P1,plus(P3,scale(P1,-1n))],[P2,plus(P3,scale(P2,-1n))]];
   const complements=[0,2,4], denom=4;
   const layer=(i,t)=>plus(scale(raw[i][0],t<=multip[i]?1n:0n),scale(raw[i][1],t<=complements[i]?1n:0n));
   const averaged=raw.map(([a,b],i)=>plus(scale(a,BigInt(multip[i])),scale(b,BigInt(complements[i]))));
   let l=0n;lists([1,2,3,4],3,ts=>l+=tr(prod(ts.map((t,i)=>mm(layer(i,t),Us[i])))));
   assert.equal(l,tr(prod(averaged.map((Y,i)=>mm(Y,Us[i])))));checks.layers++;
  }
 }
}
const w=tr(prod([P0,P1,P2]));assert.equal(w,-1575n);checks.negativeHistory++;
// Each mod-8 anchor class has fixed offset and parity in translated side-4 tiles.
const dims=[8,16,8,16], dirs=[[0,1,3],[0,2,3],[1,2,3]], keys=new Set();
for(let i=0;i<dims[0];i++)for(let j=0;j<dims[1];j++)for(let k=0;k<dims[2];k++)for(let l=0;l<dims[3];l++){
 const x=[i,j,k,l];
 for(const d of dirs){
  const origin=x.map((u,j)=>((u%4)-1+dims[j])%dims[j]);
  const relative=x.map((u,j)=>(u-origin[j]+dims[j])%dims[j]);
  assert.ok(relative.every(u=>u%4===1));
  const tile=relative.map(u=>Math.floor(u/4));
  const parity=tile.map(t=>t%2);
  for(let j=0;j<4;j++)assert.equal(parity[j], +(x[j]%8>=4));
  const key=d.join('')+':'+x.map(v=>v%8).join(',')+':'+tile.join(',');
  assert.ok(!keys.has(key));keys.add(key);checks.tileClass++;
 }
}
console.log(JSON.stringify(checks));
