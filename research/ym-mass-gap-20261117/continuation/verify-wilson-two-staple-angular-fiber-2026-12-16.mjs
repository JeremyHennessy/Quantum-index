import assert from "node:assert/strict";
const P=1000003;
const m=x=>(x%P+P)%P, mul=(x,y)=>m(x*y), dot=(u,v)=>u.reduce((n,x,i)=>m(n+mul(x,v[i])),0);
const plus=(u,v)=>u.map((x,i)=>m(x+v[i])), minus=(u,v)=>u.map((x,i)=>m(x-v[i]));
function inv(x){let r=1;for(let k=P-2;k;k>>=1,x=mul(x,x))if(k&1)r=mul(r,x);return r;}
function sphere(y){const s=y.reduce((a,b)=>m(a+mul(b,b)),0),t=inv(m(1+s));return [mul(1-s,t),...y.map(x=>mul(2*x,t))];}
let identities=0, swaps=0;
for(let u=1;u<=27;u++)for(let j=1;j<=29;j++){
 const v=sphere([u,j,u-j]),w=sphere([j,-u,u+j]), S=plus(v,w),D=minus(v,w);
 const h=plus(sphere([1,u,j]),sphere([u,-2,3]));
 const K=plus(h,S), A=dot(K,v), B=dot(K,w);
 assert.equal(dot(v,v),1);assert.equal(dot(w,w),1);assert.equal(dot(S,D),0);
 assert.equal(m(dot(S,S)+dot(D,D)),4);
 assert.equal(m(A-B),dot(K,D));assert.equal(m(A+B),dot(K,S));identities+=6;
 // Swapping the literals keeps the heat bath identical but changes the mark.
 const a=2,b=-3, x=m(a*A+b*B),y=m(a*B+b*A);
 assert.equal(m(x-y),mul(a-b,dot(K,D)));if(x!==y)swaps++;
 assert.equal(m(A+B),m(B+A));
}
assert(swaps>750);
const offs=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
let pairIncidence=0;
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){assert.equal(offs[i].reduce((s,x,k)=>s+Math.abs(x-offs[j][k]),0),2);pairIncidence++;}
console.log(JSON.stringify({identities,swaps,pairIncidence}));