import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++};
const E=[2n,0n,0n,0n],rr=n=>Array.from({length:n},(_,i)=>i);
function mul([w,x,y,z],[v,a,b,c]){
 const z0=[w*v-x*a-y*b-z*c,w*a+x*v+y*c-z*b,w*b-x*c+y*v+z*a,w*c+x*b-y*a+z*v];
 if(z0.some(x=>x%2n))throw Error("outside exact unit ring");return z0.map(x=>x/2n);
}
const inv=([w,x,y,z])=>[w,-x,-y,-z],trace=a=>a[0],product=q=>q.reduce(mul,E);
const basis=rr(4).map(i=>rr(4).map(j=>i===j?2n:0n));
const units=[...basis,...basis.map(x=>x.map(y=>-y)),...rr(16).map(i=>rr(4).map(j=>i&(1<<j)?1n:-1n))];
const me=(i,j)=>units[(i*(j+3)+j*j+11*j)%units.length];
for(let i=0;i<120;i++){
 const U=rr(4).map(j=>me(i,j)),a=rr(4).map(j=>me(i+3,j+3)),b=rr(4).map(j=>me(i+9,j+7));
 const C=rr(4).map(j=>mul(inv(b[j]),a[(j+1)%4]));
 const shifted=U.map((u,j)=>product([a[j],u,inv(b[j])]));
 ok(trace(product(shifted))===trace(product(U.flatMap((u,j)=>[u,C[j]]))));
 const cminus=rr(4).map(j=>mul(b[j],inv(a[(j+1)%4])));
 ok(cminus.every((c,j)=>trace(c)===trace(C[j])));
 const variants=C.map(c=>basis.map(x=>product([inv(x),c,x])));
 let total=0n;
 for(const c0 of variants[0])for(const c1 of variants[1])for(const c2 of variants[2])for(const c3 of variants[3]){
  total+=trace(product(U.flatMap((u,j)=>[u,[c0,c1,c2,c3][j]])));
 }
 ok(total*16n===256n*trace(product(U))*C.reduce((r,c)=>r*trace(c),1n));
}
for(let i=1;i<=1000;i++){
 const x=rr(4).map(j=>(((i*(j+7)+j*157)%1009)-504)*Math.PI/504);
 const c=x.map(Math.cos);const v=1-c.reduce((u,v)=>u*v,1);
 ok(v<=c.reduce((u,v)=>u+1-v,0)+1e-12);
 ok(v<=x.reduce((u,v)=>u+v*v/2,0)+1e-12);
}
for(let L=3;L<13;L++){
 const sign=(x,mu)=>mu===0&&x[0]===L-1?-1:1;
 const step=(x,m)=>x.map((v,j)=>j===m?(v+1)%L:v);
 for(let u=0;u<L;u++)for(let v=0;v<L;v++)for(let m=0;m<3;m++)for(let n=m+1;n<3;n++){
  const x=[u,v,0];ok(sign(x,m)*sign(step(x,m),n)*sign(step(x,n),m)*sign(x,n)===1);
 }
 ok(rr(L).map(i=>sign([i,0,0],0)).reduce((a,b)=>a*b,1)===-1);
}
console.log(JSON.stringify({checks,gaugeAverages:120,individualConjugateWords:120*256}));