import assert from 'node:assert/strict';
let count=0;const eq=(x,y)=>{assert.deepEqual(x,y);count++};
function mul(q,r){const[a,b,c,d]=q,[e,f,g,h]=r;return[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e]}
const basis=[0,1,2,3].map(i=>[0,1,2,3].map(j=>Number(i===j)));
function random(n){let s=n;return ()=>{s=(1664525*s+1013904223)>>>0;return (s%11)-5}}
for(let seed=0;seed<1520;seed++){
 const r=random(seed),x=basis.map(()=>r());
 for(const l of basis.slice(1))for(const v of basis.slice(1)){
  eq(mul(l,mul(x,v)),mul(mul(l,x),v));
  eq(mul(l,mul(l,x)),x.map(y=>-y||0));
  eq(mul(mul(x,v),v),x.map(y=>-y||0));
 }
}
const mat=(f)=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>f(i,j)));
const add=(x,y,s=1)=>mat((i,j)=>x[i][j]+s*y[i][j]);
const prod=(x,y)=>mat((i,j)=>x[i].reduce((z,v,k)=>z+v*y[k][j],0));
const trans=m=>mat((i,j)=>m[j][i]);
const com=(x,y)=>add(prod(x,y),prod(y,x),-1);
for(let k=0;k<2300;k++){
 const r=random(k+91),a=mat(()=>r()),b=mat(()=>r()),h=mat(()=>r());
 const A=add(a,trans(a)),B=add(b,trans(b)),H=add(h,trans(h)),C=com(A,B),AB=prod(A,B),BA=prod(B,A);
 eq(com(prod(A,A),prod(B,B)),[prod(A,prod(C,B)),prod(AB,C),prod(C,BA),prod(B,prod(C,A))].reduce((x,y)=>add(x,y)));
 eq(prod(A,prod(H,A)),add(prod(prod(A,A),H),prod(A,com(H,A))));
 eq(trans(C),mat((i,j)=>-C[i][j]||0));
}
console.log(count+' exact assertions');
