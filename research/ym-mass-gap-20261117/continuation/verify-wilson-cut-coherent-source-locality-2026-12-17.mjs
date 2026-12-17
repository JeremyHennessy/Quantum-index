import assert from 'node:assert/strict';
const m=1000003,norm=x=>((x%m)+m)%m;
const pow=(a,r)=>{let b=1;for(;r;r=Math.floor(r/2),a=norm(a*a))if(r%2)b=norm(a*b);return b;};
const frac=(p,q)=>norm(p*pow(norm(q),m-2));
const ch=(A,B,sign=1)=>A.map((r,i)=>r.map((x,j)=>norm(x+sign*B[i][j])));
const scale=(A,c)=>A.map(r=>r.map(x=>norm(x*c)));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((v,t,i)=>norm(v+t*B[i][j]),0)));
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const diag=(...ns)=>eye(ns.length).map((r,i)=>r.map(x=>norm(x*ns[i])));
const col=(A,j)=>A.map(r=>[r[j]]);
const rotation=(i,j,k)=>{
 const A=eye(3),c=frac(k*k-1,k*k+1),s=frac(2*k,k*k+1);
 A[i][i]=A[j][j]=c;A[i][j]=s;A[j][i]=norm(-s);return A;
};
const P=diag(1,1,0),Q=diag(0,0,1);
let cases=0, checks=0;
for(let k=25;k<=41;k++)for(let l=31;l<=45;l++)for(let e=1;e<=6;e++){
 const X=mul(rotation(0,2,k),rotation(1,2,l)),H=mul(mul(X,diag(0,e,24+e)),tr(X)), D=H[2][2],C=mul(mul(Q,H),P);
 const f=diag(frac(1,D),frac(1,norm(D-e)),0);
 const A=scale(mul(mul(mul(C,X),f),tr(X)),-1);
 const K=scale(mul(A,P),frac(1,norm(1-A[2][2])));
 const J=ch(P,K),G=mul(tr(J),J);
 assert.deepEqual(mul(tr(X),X),eye(3));checks++;
 for(let j=0;j<2;j++){
  const v=col(X,j), u=mul(P,v), q=mul(Q,v);
  assert.deepEqual(mul(A,v),q);assert.deepEqual(mul(K,u),q);
  assert.deepEqual(mul(J,u),v);checks+=3;
  for(let i=0;i<2;i++){
   assert.deepEqual(mul(mul(tr(mul(P,col(X,i))),G),u),[[+(i===j)]]);checks++;
  }
 }
 // Real size of the independently chosen two rotations bounds distance to the high basis.
 const sk=2*k/(k*k+1),sl=2*l/(l*l+1), Dreal=(1-sk*sk)*((1-sl*sl)*(24+e)+sl*sl*e);
 assert(Dreal-e>20 && 24+e-Dreal<(Dreal-e)/2);checks++;
 cases++;
}
// A remote spectator flip remains unit strength under exact graph normalization,
// even if its physical gap becomes arbitrarily small.
for(let n=2;n<=100;n++){const c=frac(n*n-1,n*n+1),s=frac(2*n,n*n+1);assert.equal(norm(c*c+s*s),1);checks++;}
console.log(JSON.stringify({cases,checks}));
