// Fixtures for original-period soft-Bohr source-weighted deletion. Run with node.
"use strict";
function check(x,label){if(!x)throw Error(label)}
function near(x,y,tol=3e-11){return Math.abs(x-y)<=tol*Math.max(1,Math.abs(x),Math.abs(y))}
let exactCut=0,exactSplit=0,transitions=0,normBounds=0,spectator=0,control=0;
for(let d=2;d<=9;d++)for(let seed=1;seed<=800;seed++){
  const u=Array.from({length:d},(_,i)=>BigInt((i*31+seed*13)%17-8));
  const r=Array.from({length:d},(_,i)=>BigInt((i*59+seed*11)%29+1));
  const u2=u.reduce((s,x)=>s+x*x,0n);if(!u2)continue;
  const lhs=u.reduce((s,x,i)=>s+x*x*r[i],0n);
  const rhs=u.reduce((s,x,i)=>s+x*x*r[i]*r[i],0n);
  check(lhs*lhs<=rhs*u2,"exact rank-one projection Schatten-four bound");exactCut++;
}
for(let N=4;N<170;N+=4)for(let h=1;h<=N/4;h++){
  for(let j=0;j<=N;j++){
    const s8=3*N-j*4; // t=j/2 in units of one lattice step.
    check(3*N-s8===4*j&&N+s8===4*N-4*j,"exact weight split");
    exactSplit++;
  }
}
const tr=(A)=>A.reduce((s,r,i)=>s+r[i],0);
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0)));
const fro=A=>A.reduce((s,r)=>s+r.reduce((t,x)=>t+x*x,0),0);
function matrix(E,M,Q,L,h,delta){
  const Z=E.reduce((s,x)=>s+Math.exp(-L*x),0);
  const R=E.map(x=>Math.exp(-L*x)/Z), t=h/2;
  const rhoB=M.map((row,i)=>row.map((x,j)=>x*Math.pow(R[i]*R[j],1/8)));
  const ba=mul(rhoB,rhoB), B4=Math.sqrt(tr(mul(ba,ba)));
  const S=M.map((row,i)=>row.map((x,j)=>{
    const w=E[i]-E[j];
    return w===0?0:x*Math.exp(-t*E[i]-(L/2-t)*E[j]-(w/delta)**2)/Math.sqrt(Z);
  }));
  let hard=0,unbalanced=0;
  for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++){
    const w=E[i]-E[j];
    if(w===0){check(S[i][j]===0,"degenerate plateau cleared exactly");control++;}
    if(w>0&&w<=delta){
      const a=M[i][j]**2*Math.exp(-L*E[j]-h*w)/Z;
      const b=S[i][j]**2*Math.exp(2*(w/delta)**2);
      check(near(a,b),"packet lower-endpoint coefficient");hard+=a;transitions++;
    }
    if(w>0)unbalanced+=M[i][j]**2*Math.exp(-L*E[j]-h*w-2*(w/delta)**2)/Z;
    const b0=E[i]===E[j]?0:rhoB[i][j];
    const split=Math.pow(R[i],1/4)*b0*Math.exp((3*L/8-t)*w-(w/delta)**2);
    check(near(split,S[i][j]),"same-period Gaussian split with common high energy");transitions++;
  }
  const D=mul(Q,S), rem=S.map((r,i)=>r.map((x,j)=>x-D[i][j]));
  const mu=Q.reduce((z,r,i)=>z+r[i]*R[i],0);
  const budget=4*Math.sqrt(mu)*Math.exp(((3*L/8-t)*delta)**2/2)*B4;
  check(fro(D)<=budget+4e-12,"source-weighted noncommuting deletion");
  check(near(fro(D)+fro(rem),fro(S)),"orthogonal retained/discarded balance");
  check(hard<=Math.exp(2)*(fro(rem)+budget)+4e-12,"hard-source window upper");
  normBounds+=3;return {hard,unbalanced,mu,ds:fro(D),ret:fro(rem)};
}
for(let d=2;d<=8;d++)for(let z=1;z<=64;z++){
  const E=Array.from({length:d},(_,i)=>((i*11+z*27)%14)/16);
  const M=E.map((_,i)=>E.map((_,j)=>((Math.min(i,j)*7+Math.max(i,j)*41+2*z)%23-11)/8));
  const u=E.map((_,i)=>(i*71+7*z)%11-5), v=u.reduce((s,x)=>s+x*x,0);
  const Q=E.map((_,i)=>E.map((_,j)=>u[i]*u[j]/v));
  for(const L of [4,8,16,24])for(const delta of [1/(2*L),1/L,3/L])matrix(E,M,Q,L,1,delta);
}
const E=[0,.125,.5],M=[[1,3,4],[3,2,6],[4,6,5]],Q=[[.5,.5,0],[.5,.5,0],[0,0,0]];
for(const L of [4,8,16])for(const d of [1/L,2/L]){
 const a=matrix(E,M,Q,L,1,d);
 const S=[0,.05,.25,.75,1], EI=S.flatMap(x=>E.map(y=>x+y));
 function product(X){return EI.map((_,i)=>EI.map((_,j)=>Math.floor(i/3)===Math.floor(j/3)?X[i%3][j%3]:0));}
 const b=matrix(EI,product(M),product(Q),L,1,d);
 for(const key of ["hard","unbalanced","mu","ds","ret"]){check(near(a[key],b[key]),"uncoupled spectator invariance");spectator++;}
}
console.log(JSON.stringify({exactCut,exactSplit,transitions,normBounds,spectator,control}));
