import assert from 'node:assert/strict';
let count=0;const ok=x=>{assert.ok(x);count++};
for(let D=3n;D<180n;D++){
 let prior=0n;
 for(let l=0n;l<D;l++){
  const next=(2n*l+1n)*(D*D-1n-l*(l+1n))-prior;
  ok(next===(l+1n)*(D*D-(l+1n)*(l+1n)));
  prior=next;
 }
 ok(prior===0n);
}
const mul=(A,B)=>A.map((r,i)=>r.map((_,j)=>r.reduce((a,x,k)=>a+x*B[k][j],0n)));
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const neg=A=>A.map(r=>r.map(x=>-x));
const sc=(A,c)=>A.map(r=>r.map(x=>x*c));
const comm=(A,B)=>add(mul(A,B),neg(mul(B,A)));
const anti=(A,B)=>add(mul(A,B),mul(B,A));
for(let n=6;n<=20;n++){
 const mat=f=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
 const X=mat((i,j)=>i===j?BigInt(i*(i+1)):0n);
 const Y=mat((i,j)=>i===j?12n-X[i][j]/2n:Math.abs(i-j)===1?BigInt(Math.min(i,j)+3):0n);
 const C=comm(X,Y);
 for(const a of [1n,2n,3n])for(const b of [3n,5n])for(const g of [-4n,0n,3n]){
  const u=2n,v=-1n,al=9n,eta=5n,s=b*g-a*al,t=b*eta-a*g;
  ok(a*s+b*t===b*b*eta-a*a*al);
  const F=add(sc(X,b),sc(Y,a)),B=add(add(sc(X,u),sc(Y,v)),add(add(sc(mul(X,X),al),sc(anti(X,Y),g)),sc(mul(Y,Y),eta)));
  const J=comm(F,B);
  for(let l=0;l+1<n;l++){
   ok(J[l][l+1]===C[l][l+1]*(b*v-a*u+24n*t+(2n*s-t)*(X[l][l]+X[l+1][l+1])/2n));
   if(l+2<n)ok(J[l][l+2]===t*(X[l][l]-X[l+2][l+2])*Y[l][l+1]*Y[l+1][l+2]);
  }
  ok(J.every((r,i)=>r.every((x,j)=>Math.abs(i-j)<=2||x===0n)));
 }
}
for(let D=36n;D<=600n;D++){
 const a=D/4n,b=2n*D/3n;
 const arg=l=>2n*(l+1n)**2n;
 for(const k of [0n,D/100n,D/20n]){
  ok(arg(b+k)-arg(a+k)>=D*D/2n);
  for(const l of [a+k,b+k]){
   const u=l+1n,p=u*u*(D*D-u*u)**2n,q=4n*(4n*u*u-1n);
   ok(100n*p>D**4n*q);
  }
 }
}
console.log(count+' exact recoupling and commutator debit assertions passed');
