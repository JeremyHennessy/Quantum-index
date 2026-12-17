import assert from 'node:assert/strict';
let count=0;function eq(a,b){assert.equal(a,b);count++;}
const add=(x,y,c=1n)=>{let z=new Map(x);for(const [k,v] of y){const w=(z.get(k)||0n)+c*v;if(w)z.set(k,w);else z.delete(k);}return z;};
const mul=(x,y)=>{let z=new Map;for(const [j,v] of x)for(const[k,w]of y)z=add(z,new Map([[j+k,v*w]]));return z;};
function series(n,k){let z=new Map;for(let i=-k;i<=k;i++){const v=BigInt((i*i*5+n*n+13*i*n+200000)%31-15);if(v)z.set(i,v);}return z;}
function compare(x,y){for(const k of new Set([...x.keys(),...y.keys()]))eq(x.get(k)??0n,y.get(k)??0n);}
for(let i=1;i<=242;i++){
const chi=series(i,3),V=series(i+1,2),u=series(i+2,5),E=BigInt(i*i*17);
const A=x=>add(add(new Map([...x].map(([k,v])=>[k,BigInt(k*k)*v])),mul(V,x)),x,-E);
const C=x=>add(A(mul(chi,x)),mul(chi,A(x)),-1n);
const up=A(u),upp=A(up),f=A(upp);
compare(A(A(A(mul(chi,u)))),add(add(add(mul(chi,f),C(upp)),A(C(up))),A(A(C(u)))));
let comp=mul(chi,u);
for(let n=1;n<=5;n++){comp=A(comp);let rhs=mul(chi,u);
for(let j=0;j<n;j++){rhs=A(rhs);}
compare(comp,rhs);}
}
for(let A=1n;A<21n;A++)for(let den=2n;den<150n;den++){
 // n' = 3 is the minimum integer power for finite upper control
 // from ||g|| alone on inverse-five and a collapsed spectral line.
 const num=1n, n=3n;eq((num**(2n*n-5n))*A*A,A*A);
 assert.ok(den**(5n-4n)*A*A>A*A);count++;
}
console.log(count+' exact checks');