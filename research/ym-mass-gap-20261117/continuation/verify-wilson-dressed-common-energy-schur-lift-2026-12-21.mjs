import assert from 'node:assert/strict';
const abs=a=>a<0n?-a:a, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error('division by zero');if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)), mat=(n,m,f)=>row(n,i=>row(m,j=>f(i,j)));
const eye=n=>mat(n,n,(i,j)=>q(i===j?1:0)),zero=(n,m)=>mat(n,m,()=>q(0)), tr=A=>mat(A[0].length,A.length,(i,j)=>A[j][i]);
const plus=(A,B)=>mat(A.length,A[0].length,(i,j)=>add(A[i][j],B[i][j])), minus=(A,B)=>mat(A.length,A[0].length,(i,j)=>sub(A[i][j],B[i][j]));
const sc=(A,b)=>A.map(r=>r.map(x=>mul(x,b))), dot=(x,y)=>x.map((v,k)=>mul(v,y[k])).reduce(add,q(0));
const times=(A,B)=>{const bt=tr(B);return mat(A.length,B[0].length,(i,j)=>dot(A[i],bt[j]))};
const pr=(...a)=>a.slice(1).reduce(times,a[0]);
const cut=(A,i,j,n,m)=>mat(n,m,(k,l)=>A[i+k][j+l]),stack=(A,B)=>[...A,...B];
const diag=(...a)=>mat(a.length,a.length,(i,j)=>i===j?q(a[i]):q(0));
function inv(A){const [[a,b],[c,d]]=A,det=sub(mul(a,d),mul(b,c));return [[div(d,det),div(neg(b),det)],[div(neg(c),det),div(a,det)]]}
const HH=v=>{const vv=v.map(x=>q(x)),m=dot(vv,vv);return minus(eye(v.length),sc(mat(v.length,v.length,(i,j)=>mul(vv[i],vv[j])),div(q(2),m)))};
let checks=0;
function eq(A,B){assert.deepEqual(A,B);checks+=A.length*A[0].length}
let fixtures=0;
for(let i=1;i<=6;i++)for(let j=1;j<=5;j++)for(let k=1;k<=3;k++){
 const O=times(HH([i,j,2,1]),HH([1,2,k,1]));
 const F=cut(O,0,0,4,2),X=cut(F,0,0,2,2),Y=cut(F,2,0,2,2), H=diag(-i,j), H2=times(H,H);
 const K=pr(O,diag(-i,j,23+k,32+j),tr(O)), A=cut(K,0,0,2,2), B=cut(K,2,0,2,2), D=cut(K,2,2,2,2), D1=inv(D), D2=times(D1,D1);
 const G=plus(eye(2),pr(tr(B),D2,B)), S=minus(A,pr(tr(B),D1,B)), R=times(inv(G),S);
 const J=stack(eye(2),sc(times(D1,B),q(-1))),J1=stack(zero(2,2),sc(times(D2,B),q(-1)));
 const L=plus(J,times(J1,R));
 eq(pr(tr(J),J),G);
 eq(pr(tr(J),K,J),S);
 const defect=minus(times(R,X),times(X,H));
 eq(defect,sc(pr(inv(G),tr(B),D2,Y,H2),q(-1)));
 eq(minus(times(K,L),times(L,R)),sc(pr(J1,R,R),q(-1)));
 eq(minus(F,times(L,X)),minus(stack(zero(2,2),pr(D2,Y,H2)),times(J1,defect)));
 const T=pr(tr(L),L);
 eq(pr(tr(X),T,X),pr(tr(times(L,X)),times(L,X)));
 const W=mat(4,4,(r,s)=>q((r+1)*(s+1)+(r===s?i+j:0)));
 eq(pr(tr(times(L,X)),W,times(L,X)),pr(tr(X),tr(L),W,L,X));
 for(const E of [0,11,52]){
  const native=plus(K,sc(eye(4),q(E))),clock=plus(R,sc(eye(2),q(E)));
  eq(minus(times(native,L),times(L,clock)),sc(pr(J1,R,R),q(-1)));
 }
 fixtures++;
}
console.log(fixtures+" noncommuting rational blocks; "+checks+" exact entries, including original-clock and source-matrix checks");
