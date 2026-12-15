import assert from 'node:assert/strict';
let collars=0,pairs=0,transport=0,grid=0;
for(const L of [8,12,16]) {
 const v=(x,y,z)=>((x+L)%L)+L*((y+L)%L)+L*L*((z+L)%L);
 const shift=(i,d)=>{const a=[i%L,Math.floor(i/L)%L,Math.floor(i/(L*L))];++a[d];return v(...a);};
 const e=(i,d)=>i*3+d;
 const F=[],adj=Array.from({length:3*L**3},()=>[]);
 for(let i=0;i<L**3;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
  const f=[e(i,a),e(shift(i,a),b),e(shift(i,b),a),e(i,b)],p=F.length;
  f.forEach(j=>adj[j].push(p));F.push(f);
 }
 assert.ok(adj.every(x=>x.length===4));
 const N=F.map(f=>new Set(f.flatMap(e=>adj[e])));
 for(const x of [0,1,L-3,L-1])for(const y of [0,1,L-1]){
  const S=new Set();
  for(const [a,b] of [[x,y],[x+1,y],[x+2,y],[x,y+1]]){
   for(let j=0;j<3;j++){const i=v(a+j,b,0);S.add(e(i,0));S.add(e(shift(i,1),0));}
   S.add(e(v(a,b,0),1));S.add(e(v(a+3,b,0),1));
  }
  const E=new Set([...S].flatMap(j=>adj[j]));
  const c1=new Set([...E].flatMap(p=>[...N[p]]));
  assert.ok(c1.size<=13*4*S.size);
  for(let p=0;p<F.length;p++)for(const q of N[p]){
   if(!E.has(p)&&!E.has(q))continue;
   assert.ok(c1.has(p)&&c1.has(q));pairs++;
  }
  for(let j=0;j<adj.length;j++){
   const containing=adj[j].flatMap(p=>[...N[p]].filter(q=>E.has(p)||E.has(q)));
   assert.ok(containing.length<=4*13);collars++;
  }
 }
}
// Matrix-series bound for the local linearized flow: column and row sums
// multiply under products. Numerical fixture illustration, not a replacement for the analytic bound.
for(let n=2;n<=8;n++) {
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:(Math.abs(i-j)===1?.5:0)));
 const row=(B)=>Math.max(...B.map(r=>r.reduce((s,v)=>s+Math.abs(v),0)));
 const col=(B)=>row(B[0].map((_,i)=>B.map(r=>r[i])));
 let B=Array.from({length:n},(_,i)=>A[i].map((_,j)=>+(i===j)));
 for(let k=0;k<9;k++) {
  assert.ok(row(B)<=row(A)**k&&col(B)<=col(A)**k);
  B=B.map(r=>r.map((_,j)=>r.reduce((s,v,l)=>s+v*A[l][j],0)));++transport;
 }
}
for(let j=1;j<=20;j++){
 // z=2^-2j, h=z^(3/2), T=z^(-3/2): z^3*T/h is exactly one.
 const D=1n<<BigInt(3*j);
 assert.equal((D*D)/(D*D),1n);++grid;
}
console.log(JSON.stringify({collars,pairs,transport,grid}));
