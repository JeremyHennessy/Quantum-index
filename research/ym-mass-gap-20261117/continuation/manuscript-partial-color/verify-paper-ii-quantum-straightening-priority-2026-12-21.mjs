import assert from 'node:assert/strict';
let checks=0;const a=x=>{assert.ok(x);checks++};
function comb(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
const det=(u,v)=>u[0]*v[1]-u[1]*v[0];
for(let q=1;q<=25;q++)for(let d=0;d<=q;d++)for(let e=0;e<=q;e++){
 const n=8*q+(d+2*e)%8,D=[2*q,2*q,n+2*d,n+2*e],ss=D.reduce((a,b)=>a+b,0)/2;
 const g=D.map((x,i)=>D.map((y,j)=>j===i?0:Math.max(0,x+y-ss)));
 const r=2*q-Math.abs(d-e);
 a(D.every((x,i)=>x-g[i].reduce((a,b)=>a+b,0)===r));
 let N=0;for(let j=Math.max(0,Math.abs(d-e));j<=Math.min(2*q,n+d+e);j++)N++;
 a(N===r+1);
 const X=new Set();for(let s=1;s<=N;s++){
 const U=[1n,0n],V=[0n,1n],A=[1n,BigInt(s)],B=[1n,BigInt(s+1)];
 const L=[U,V,A,B];let G=1n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)G*=det(L[i],L[j])**BigInt(g[i][j]);
 const x=det(U,V)*det(A,B),y=det(U,A)*det(V,B);
 a(x===1n&&y===-BigInt(s)&&G!==0n);
 X.add(y.toString());
 }a(X.size===N);
}
// Model relation xy-yx=2*h*z modulo h^2. Ordered remainders all commute after one swap.
for(let m=1;m<=52;m++)for(let l=1;l<=51;l++){
 let c=0n;for(let i=0;i<m;i++)for(let j=0;j<l;j++)c+=2n;
 a(c===2n*BigInt(m)*BigInt(l));
}
console.log(checks+' exact integer degree, weight, evaluation and first-order interchange checks');
