import assert from "node:assert/strict";
let checks=0;const ck=x=>{assert.ok(x);checks++};
const plus=(n,d=1n)=>[n,d],add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],mul=(a,b)=>[a[0]*b[0],a[1]*b[1]],eq=(a,b)=>a[0]*b[1]===b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
for(let R=4n;R<=128n;R++)for(let c=1n;c<=4n;c++){
 if(c>R)continue;
 const v=[R,R,c],den=v.reduce((s,x)=>s+x*x,0n),U=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>plus((i===j?den:0n)-2n*v[i]*v[j],den)));
 const E=[0n,1n,R];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  let t=plus(0n),odd=plus(0n),prod=plus(0n);
  for(let q=0;q<3;q++){
   const x=mul(U[i][q],U[q][j]);prod=add(prod,x);t=add(t,mul(plus(E[i]+E[j]-2n*E[q]),x));odd=add(odd,mul(plus(-2n*E[q]),x))
  }
  ck(eq(prod,plus(i===j?1n:0n)));ck(eq(t,add(plus(i===j?2n*E[i]:0n),odd)));
 }
 const f=mul(plus(2n*R-1n),mul(U[0][2],U[2][1]));
 ck(lt(plus(c*c,2n*R),f));ck(lt(f,plus(3n*c*c,R)));
}
for(let i=0;i<400;i++)for(let j=i+4;j<=i+8;j++){
 const b=(x)=>Math.floor(x/4);ck(b(j)-b(i)>=1&&b(j)-b(i)<=2);
}
console.log({checks});
