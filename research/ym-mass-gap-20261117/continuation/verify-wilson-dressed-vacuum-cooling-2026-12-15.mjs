// Exact finite controls for ground-annihilating vacuum compression and the thermal line.
function mat(n,f){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(f(i,j))));}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const mm=(A,B)=>A.map(r=>tr(B).map(c=>r.reduce((s,v,j)=>s+v*c[j],0n)));
const add=(A,B,k=1n)=>A.map((r,i)=>r.map((x,j)=>x+k*B[i][j]));
const sc=(A,k)=>A.map(r=>r.map(x=>k*x));
const eq=(A,B)=>A.every((r,i)=>r.every((x,j)=>x===B[i][j]));
const sub=(A,m)=>mat(m,(i,j)=>A[i][j]);
const emb=(A,n)=>mat(n,(i,j)=>Math.floor(i/A.length)===Math.floor(j/A.length)?A[i%A.length][j%A.length]:0n);
let nested=0,rotation=0,telescopes=0,pressure=0,balls=0;
for(let n of [2,4,8,16,32])for(let s=1;s<=45;s++){
  const A=mat(n,(i,j)=>i*j===0?0:((i+j)*31+i*j*17+s*(18+i*j))%113-56);
  let v=mat(n,()=>0);
  for(let m=1;m<=n;m*=2){
    const B=add(sub(A,m),m===1?mat(1,()=>0):emb(sub(A,m/2),m),-1n);
    if(!B.every(r=>r[0]===0n)||!B[0].every(x=>x===0n))throw Error('vacuum term');
    v=add(v,emb(B,n));nested++;
  }
  if(!eq(A,v))throw Error('telescoping');telescopes++;
}
for(const [c,s,d] of [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]])for(let E=3;E<=16;E++){
  const U=mat(3,(i,j)=>[[c,-s,0],[s,c,0],[0,0,d]][i][j]),dd=BigInt(d*d);
  const diag=mat(3,(i,j)=>i===j?[0,E,E+1][i]:0);
  const H=mm(mm(U,diag),tr(U)); // denominator dd
  if(!eq(mm(mm(tr(U),H),U),sc(diag,dd*dd))||H[0][1]===0n)throw Error('nontrivial exact rotation');
  const W=mat(3,(i,j)=>[[1,4,3],[4,5,2],[3,2,6]][i][j]),rotated=mm(mm(tr(U),W),U);
  const soft=mat(3,(i,j)=>Math.abs(Number(diag[i][i]-diag[j][j]))<=1?rotated[i][j]:0n);
  const centered=add(soft,sc(mat(3,(i,j)=>Number(i===j)),soft[0][0]),-1n);
  if(!centered[0].every(x=>x===0n)||!centered.every(r=>r[0]===0n)||centered[1][2]!==rotated[1][2]||centered[1][2]===0n)throw Error('soft filter');
  const comm=add(mm(H,W),mm(W,H),-1n),target=sc(add(mm(diag,rotated),mm(rotated,diag),-1n),dd);
  if(!eq(mm(mm(tr(U),comm),U),target))throw Error('commutator');rotation++;
}
for(let i=1;i<=12;i++)for(let j=1;j<=12;j++)for(let N of [12,24,48,96]){
 const k=6*(100-i-j);
 if(k*(N-3)<=100*N*3)throw Error('lost cooling rate 3');pressure++;
}
for(let n=0;n<=40;n++){
 let actual=0;for(let x=-n;x<=n;x++)for(let y=-n;y<=n;y++)actual+=Math.max(0,2*(n-Math.abs(x)-Math.abs(y))+1);
 if(actual!==(4*n*n*n+6*n*n+8*n+3)/3)throw Error('shell count');balls++;
}
console.log(JSON.stringify({nested,rotation,telescopes,pressure,balls}));