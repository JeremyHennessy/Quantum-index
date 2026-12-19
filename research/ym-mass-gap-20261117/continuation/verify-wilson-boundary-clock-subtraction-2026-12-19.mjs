// Exact integer replay of the quotient coefficient and noncommuting operator test.
let checks=0;
function ck(v){checks++;if(!v)throw Error("check "+checks);}
const D=5,N=3; const I=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?1n:0n));
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const sc=(A,s)=>A.map(r=>r.map(x=>x*s));
const mul=(A,B)=>A.map(r=>r.map((_,j)=>r.reduce((a,v,i)=>a+v*B[i][j],0n)));
const eq=(A,B)=>A.every((r,i)=>r.every((x,j)=>x===B[i][j]));
for(let j=1n;j<=1600n;j++){
  const b=j*j-1n;
  ck(j**4n-4n*j*j+3n===b*b-2n*b);
}
// Series matrix coefficient times common integer denominators.
for(let a=1;a<=D;a++)for(let b=1;b<=D;b++)for(let c=1;c<=D;c++){
  let A=I.map((r,i)=>r.map(v=>v*BigInt([a,b,c][i])));
  let B=[[2n,1n,0n],[1n,4n,3n],[0n,3n,5n]];
  const H=add(A,B), H2=mul(H,H), t1=sc(H,-1n), t2x2=add(H2,sc(A,-1n));
  const insertion0=H, ins1=add(sc(H2,-2n),A); // coefficient h, h²
  const stat0=t1, stat1x2=add(t2x2,sc(mul(t1,t1),3n));
  ck(eq(add(insertion0,stat0),sc(I,0n)));
  ck(eq(add(sc(ins1,2n),stat1x2),A));
  if(a!==b) ck(!eq(mul(H,A),mul(A,H))); // residual not just conserved in general
  const bridge=add(mul(mul(t1,B),I),mul(mul(I,B),t1));
  const sym=add(mul(B,t1),mul(t1,B)); ck(eq(bridge,sym)); // midpoint discrepancy begins two orders in T
  const t=add(I,sc(t1,2n)),tw=mul(mul(t,B),t), tt=mul(t,t);
  const common=add(mul(tt,B),mul(B,tt));
  const nested=add(common,sc(tw,-2n));
  ck(eq(add(add(sc(tw,2n),common),sc(nested,-1n)),sc(tw,4n))); // quarter-factor at exact two-step placement
}
console.log(checks+" exact checks");
