// Independent exact torus sign and analytic-eigenframe algebra fixtures.
// This program does not diagonalize the Wilson transfer or simulate gauge fields.
const need=(x,label)=>{if(!x)throw Error(label);};
let plaquettes=0, periodChecks=0, oddWrapFailures=0;
const xi=(x,mu)=>x.slice(0,mu).reduce((a,b)=>a+b,0)%2?-1:1;
const plus=(x,j,L)=>x.map((v,i)=>i===j?(v+1)%L[i]:v);
for (const L of [[4,4,4],[6,6,6],[6,8,10],[10,8,6],[6,6,8],[12,6,8],[5,6,8]]) {
 const even=L.every(x=>x%2===0);
 for(let i=0;i<L[0];i++)for(let j=0;j<L[1];j++)for(let k=0;k<L[2];k++){
  const x=[i,j,k];
  for(let m=0;m<3;m++){
   if(even)for(let p=0;p<3;p++){need(xi(x,m)===xi(x.map((t,d)=>d===p?t+L[p]:t),m),"period");periodChecks++;}
   for(let n=m+1;n<3;n++){
    const sign=xi(x,m)*xi(plus(x,m,L),n)*xi(plus(x,n,L),m)*xi(x,n);
    if(even){need(sign===-1,"even torus plaquette");plaquettes++;}
    else if(sign===1)oddWrapFailures++;
   }
  }
 }
}
need(oddWrapFailures>0,"odd wrap negative control");
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function F(a,b=1n){if(!b)throw Error("zero denom");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g];}
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), neg=x=>[-x[0],x[1]], mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]), inv=x=>F(x[1],x[0]);
const sub=(x,y)=>add(x,neg(y)), div=(x,y)=>mul(x,inv(y)), eq=(x,y)=>x[0]===y[0]&&x[1]===y[1], abs=x=>x[0]<0n?neg(x):x, le=(x,y)=>x[0]*y[1]<=y[0]*x[1];
const zero=F(0n),one=F(1n),two=F(2n),four=F(4n);
const mat=(f)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>f(i,j)));
const id=mat((i,j)=>i===j?one:zero), trans=A=>mat((i,j)=>A[j][i]), norm=(A,B)=>mat((i,j)=>add(A[i][j],B[i][j]));
const mm=(A,B)=>mat((i,j)=>[0,1,2].reduce((x,k)=>add(x,mul(A[i][k],B[k][j])),zero));
const same=(A,B)=>A.every((r,i)=>r.every((v,j)=>eq(v,B[i][j])));
const diag=d=>mat((i,j)=>i===j?d[i]:zero), J=diag([one,neg(one),neg(one)]);
function rot(i,j,u,du){
 const d=add(one,mul(u,u)), c=div(sub(one,mul(u,u)),d), s=div(mul(two,u),d);
 const w=div(mul(two,du),d), dc=neg(mul(s,w)),ds=mul(c,w);
 function mk(c,s,o){return mat((a,b)=>a===b?([i,j].includes(a)?c:o):a===i&&b===j?neg(s):a===j&&b===i?s:zero);}
 return [mk(c,s,one),mk(dc,ds,zero)];
}
function frame(b,j=1){
 const b2=mul(b,b),[A,dA]=rot(0,1,b,one), [B,dB]=rot(1,2,j===1?b2:b,j===1?mul(two,b):one);
 return [mm(A,B),norm(mm(dA,B),mm(A,dB))];
}
const pwr=(x,k)=>{let p=one;while(k--)p=mul(p,x);return p;};
let eigIdentities=0, parityConnections=0, invalidMixed=0;
for(let d=3n;d<=20n;d++)for(let a=1n;a<d;a++){
 const b=F(a,d), [R,dR]=frame(b),[Rn,dRn]=frame(neg(b)), Rt=trans(R);
 need(same(mm(Rt,R),id),"orthogonality");
 need(same(Rn,mm(mm(J,R),J)),"parity eigensystem");
 const C=mm(Rt,dR),Cn=mm(trans(Rn),dRn), c=C[1][2];
 need(eq(c,div(neg(mul(four,b)),add(one,pwr(b,4)))),"independent angle connection");
 need(eq(Cn[1][2],neg(c))&&le(abs(c),mul(four,b)),"same-parity gain");
 parityConnections++;
 const [Rm,dRm]=frame(b,0);const bad=mm(trans(Rm),dRm)[1][2];
 need(eq(bad,div(neg(two),add(one,mul(b,b)))),"opposite parity counter formula");
 if(d>=8n&&a===1n){need(!le(abs(bad),mul(four,b)),"finite no scalar parity");invalidMixed++;}
 for(const h of [1,2,3,4,7]){
  const l=pwr(b,4), eps=pwr(b,2*h), dl=mul(four,pwr(b,3));
  const lm=mul(l,add(one,eps)),dlm=add(mul(dl,add(one,eps)),mul(l,mul(F(BigInt(2*h)),pwr(b,2*h-1))));
  const D=diag([one,l,lm]),dotD=diag([zero,dl,dlm]);
  const Tdot=norm(norm(mm(mm(dR,D),Rt),mm(mm(R,dotD),Rt)),mm(mm(R,D),trans(dR)));
  const read=mm(mm(Rt,Tdot),R)[1][2];
  need(eq(read,mul(sub(lm,l),c)),"matched derivative pays exact small approach");
  eigIdentities++;
 }
}
console.log({plaquettes,periodChecks,oddWrapFailures,parityConnections,eigIdentities,invalidMixed});