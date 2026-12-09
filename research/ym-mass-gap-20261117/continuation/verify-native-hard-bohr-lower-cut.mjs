// Independent fixtures for a same-period, hard-Bohr lower-endpoint cut. Run with node.
"use strict";
const ck=(a,b)=>{if(!a)throw Error(b)};
const ad=([a,b],[c,d])=>[a+c,b+d], cm=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], cj=([a,b])=>[a,-b];
const zz=()=>[0n,0n],abs2=([a,b])=>a*a+b*b;
const dagger=A=>A[0].map((_,j)=>A.map(r=>cj(r[j])));
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,k)=>ad(s,cm(x,B[k][j])),zz())));
const fro=A=>A.flat().reduce((s,x)=>s+abs2(x),0n);
const norm4=A=>fro(mul(dagger(A),A));
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let triangular=0,identity=0,band=0,degenerate=0,exponents=0,cutBounds=0,counter=0,spectators=0;
for(let n=2;n<=8;n++)for(let t=1;t<=35;t++){
 const E=Array.from({length:n},(_,i)=>(17*i+31*t)%9);
 const X=E.map((_,i)=>E.map((_,j)=>[BigInt((13*i+7*j+11*t)%13-6),BigInt((31*i+37*j+61*t)%11-5)]));
 const xb=norm4(X);
 for(const c of [-4,-1,0,1,2,4]){
   const Y=X.map((r,i)=>r.map((z,j)=>E[i]<E[j]+c?z:zz()));
   const yy=mul(dagger(Y),Y),yx=mul(dagger(Y),X);
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(E[i]<=E[j]){ck(eq(yy[i][j],yx[i][j]),"nested-mask exact conditional Gram identity");identity++;}
   const d=fro(yy),b=fro(yx);
   ck(d<=2n*b && b*b<=d*xb && d<=4n*xb,"exact complex Schatten-four cut bound");triangular++;
 }
 for(const [a,b] of [[0,1],[0,5],[1,2],[1,8],[2,8],[0,16]]){
   const Y=X.map((r,i)=>r.map((z,j)=>{
      const w=E[j]-E[i], ok=w>a&&w<=b;
      const T0=E[i]<E[j]-a,T1=E[i]<E[j]-b;
      ck(ok===Boolean(Number(T0)-Number(T1)),"hard endpoint inclusion and exclusion");
      if(w===0){ck(!ok,"degenerate removed exactly");degenerate++;}
      return ok?z:zz();
   }));
   ck(norm4(Y)<=64n*xb,"uniform exact band inequality");band++;
 }
}
const fm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const fF=A=>A.flat().reduce((s,x)=>s+x*x,0);
const fs=A=>fF(fm(A[0].map((_,j)=>A.map(r=>r[j])),A));
const near=(x,y)=>Math.abs(x-y)<=4e-12*Math.max(1,Math.abs(x),Math.abs(y));
function budget(E,P,Q,L,b,lo,hi){
 const Z=E.reduce((s,x)=>s+Math.exp(-L*x),0);
 const mu=Q.reduce((s,r,i)=>s+r[i]*Math.exp(-L*E[i])/Z,0);
 const B=P.map((r,i)=>r.map(y=>Z**(-.25)*Math.exp(-(L/4-b)*E[i])*y));
 const S=B.map((r,i)=>r.map((x,j)=>{
  const yes=E[j]-E[i]>lo&&E[j]-E[i]<=hi;
  const f=Z**(-.25)*Math.exp(-L/4*E[i])*x;
  const a=P[i][j]*Math.exp(-(L/2-b)*E[i])/Math.sqrt(Z);
  ck(near(a,f),"exact original-period left allocation");exponents++;
  return yes?f:0;
 }));
 const loss=fF(fm(Q,S)), rem=fF(S.map((r,i)=>r.map((x,j)=>x-fmQ(Q,S,i,j))));
 ck(near(loss+rem,fF(S)),"orthogonal exact band split after mask");
 const B4=fs(B), rhs=8*Math.sqrt(mu*B4);
 ck(loss<=rhs+4e-12,"discarded lower channel by Gibbs rarity");
 const gap=L/2-2*b;
 const P2=fm(P,P);
 let C4=0;for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++)C4+=Math.exp(-gap*(E[i]+E[j]))*P2[i][j]*P2[j][i]/Z;
 ck(near(C4,B4),"exact original period adjacent packet-pair norm");
 cutBounds+=3;return [fF(S),loss,rem,C4,mu];
}
function fmQ(Q,S,i,j){return Q[i].reduce((s,x,k)=>s+x*S[k][j],0);}
for(let n=2;n<=8;n++)for(let t=1;t<=29;t++){
 const E=Array.from({length:n},(_,i)=>((7*i+13*t)%11)/8);
 const P=E.map((_,i)=>E.map((_,j)=>((31*(i+j)+19*i*j+17*t)%11-5)/4));
 const v=E.map((_,i)=>(19*i+13*t)%7-3),vv=v.reduce((s,x)=>s+x*x,0);
 const Q=E.map((_,i)=>E.map((_,j)=>v[i]*v[j]/vv));
 for(const L of [6,8,20,36])for(const [lo,hi] of [[0,1/L],[0,.5],[.25,1.75]])budget(E,P,Q,L,1,lo,hi);
}
for(const L of [16,24,32,48,64,96,128]){
 const b=1,omega=Math.log(2),Z=1+Math.exp(-L*omega),P=[[0,Math.exp(-b*omega/2)],[Math.exp(-b*omega/2),0]];
 const S=budget([0,omega],P,[[0,0],[0,1]],L,b,0,.7);
 ck(near(S[0],.5/Z)&&near(S[1],0),"high endpoint projected on wrong side loses full positive weight");
 ck(near(S[3],.25*(1+Math.exp(-(L-4)*omega))/Z),"exact countercontrol four marks");
 ck(S[0]/Math.sqrt(S[3]*S[4])>Math.exp(L*omega/2)/2,"high endpoint price diverges at fixed positive resolution");counter+=3;
}
const E=[0,.125,.5],P=[[1,3,4],[3,2,6],[4,6,5]],Q=[[.5,.5,0],[.5,.5,0],[0,0,0]];
for(const L of [6,8,16,32])for(const hi of [.125,.375,.5]){
 const a=budget(E,P,Q,L,1,0,hi);
 const sy=[0,.0625,.25,.75,1], Es=sy.flatMap(x=>E.map(y=>x+y));
 const lift=(X,isPacket)=>Es.map((_,i)=>Es.map((_,j)=>Math.floor(i/3)===Math.floor(j/3)?X[i%3][j%3]*(isPacket?Math.exp(-sy[Math.floor(i/3)]):1):0));
 const b=budget(Es,lift(P,true),lift(Q,false),L,1,0,hi);
 for(let j=0;j<a.length;j++){ck(near(a[j],b[j]),"decoupled thermal spectator invariance");spectators++;}
}
console.log(JSON.stringify({triangular,identity,band,degenerate,exponents,cutBounds,counter,spectators}));
