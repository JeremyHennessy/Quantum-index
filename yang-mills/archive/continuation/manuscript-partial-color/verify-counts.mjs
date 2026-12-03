import assert from "node:assert/strict";

const D=n=>{const v=BigInt(n+1);return (v**3n+v)/2n;};
const R2=(n,q)=>{let N=BigInt(n+1),Q=BigInt(q);return (Q+1n)**2n*N-Q*(Q+1n)*(Q+2n)/2n;};
const R22=q=>{let x=BigInt(q+1),Q=BigInt(q);return x*x+Q*x*(2n*Q+1n)/3n;};
const R222=q=>{let x=BigInt(q+1),Q=BigInt(q);return x**3n-Q*x*(Q+2n)/2n;};
function add(a,b){const out=new Map();for(const [i,x] of a)for(const [j,y] of b)out.set(i+j,(out.get(i+j)??0n)+x*y);return out;}
let ct=0,cc=0;
for(let n=1;n<=60;n++){
 const wt=new Map(Array.from({length:n+1},(_,j)=>[-n+2*j,1n]));
 let p=[new Map([[0,1n]])];for(let k=1;k<=6;k++)p.push(add(p[k-1],wt));
 const m=(t,j)=>(p[t].get(j)??0n)-(p[t].get(j+2)??0n);
 assert.equal(m(6,0),D(n));
 for(let K=0;K<n;K++){
  const q=Math.floor(K/2);let r2=0n,r3=0n;
  for(let j=0;j<=K;j++){
   r2+=m(2,j)*m(4,j);r3+=m(3,j)**2n;
   assert.equal(m(3,j),j%2===n%2?BigInt(j+1):0n);
  }
  assert.equal(r2,R2(n,q));
  let v=0n;for(let j=n%2;j<=K;j+=2)v+=BigInt(j+1)**2n;
  assert.equal(r3,v);ct++;
 }
}
for(let q=0;q<=60;q++){
 let a=0n,b=0n;
 for(let i=0;i<=q;i++)for(let j=0;j<=q;j++)for(let l=Math.abs(i-j);l<=i+j;l++){a++;if(l<=q)b++;}
 assert.equal(a,R22(q));assert.equal(b,R222(q));cc++;
}
const edges=new Set;
for(let r=0;r<5;r++)for(const pair of [[5,r],[(r+1)%5,(r+4)%5],[(r+2)%5,(r+3)%5]]){
 const key=pair.sort().join();assert.ok(!edges.has(key));edges.add(key);
}
assert.equal(edges.size,15);
for(const n of [200,2000,20000]){
 const K=Math.floor(n/4),q=Math.floor(K/2),k=BigInt(Math.floor((K-(n%2))/2)),p=BigInt((n%2)+1);
 const R3=(k+1n)*p*p+2n*p*k*(k+1n)+2n*k*(k+1n)*(2n*k+1n)/3n;
 const v=D(n)-5n*(3n*R2(n,q)-3n*R22(q)+R222(q))-10n*R3;
 assert.ok(Math.abs(Number(v)/Number(D(n))-413/768)<7/n);
}
console.log("PASS: "+ct+" finite character/rank checks, "+cc+" simultaneous-pair counts, factorization and ratio.");
