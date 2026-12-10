import assert from 'node:assert/strict';
const fact=n=>{let z=1n; for(let i=2;i<=n;i++)z*=BigInt(i);return z};
const bin=(n,k)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};
function bareiss(a){a=a.map(row=>row.slice());let prior=1n;const n=a.length;
 for(let k=0;k<n-1;k++){const d=a[k][k];assert(d!==0n);for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
  const b=d*a[i][j]-a[i][k]*a[k][j];assert(b%prior===0n);a[i][j]=b/prior}prior=d}
 return a[n-1][n-1]
}
let detChecks=0;
for(let m=3;m<=44;m++)for(let k=1;k<=Math.min(8,m-1);k++){
 const a=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>bin(m,k+i-j)));
 let num=1n,den=1n;for(let i=0;i<k;i++){num*=fact(m+i)*fact(i);den*=fact(k+i)*fact(m-k+i)}
 assert(num%den===0n);assert.equal(bareiss(a),num/den);detChecks++
}
function actual(n,K,J,p){
 const q=K>>1,k=K-((K-n)&1),R=n-(n+k)/2-1,m=n-q,T=Math.max(0,2*q-J+1),C=Math.max(0,R-2*q-1);
 const d=(R+1)*(q+1),piv=new Map(),unit=e=>Array.from({length:R+1},(_,i)=>Number(((-1n)**BigInt(i)*bin(e,i))%BigInt(p)));
 const mod=x=>(x%p+p)%p;
 const add=(v,e,b,w=1)=>{const a=unit(e);for(let i=0;i<a.length;i++)v[b*(R+1)+i]=mod(v[b*(R+1)+i]+w*a[i])};
 function push(v){for(let i=0;i<d;i++){if(!v[i])continue;const w=piv.get(i);
  if(w){const c=v[i];for(let j=i;j<d;j++)v[j]=mod(v[j]-c*w[j]);continue}
  let inv=1;while(v[i]*inv%p!==1)inv++;for(let j=i;j<d;j++)v[j]=mod(v[j]*inv);piv.set(i,v);return;
 }}
 for(let b=0;b<=q;b++)for(let a=0;a<=q;a++)for(const e of [a,a-(J-q+b)]){
  const v=new Int32Array(d);add(v,e,b);push(v)
 }
 const r=piv.size;
 for(let a=0;a<=q;a++)for(let j=0;j<=q;j++){
  const v=new Int32Array(d);
  for(let l=0;l+j<=q;l++)add(v,a-l,j+l,Number(((-1n)**BigInt(l)*bin(m,l))%BigInt(p)));
  push(v);
 }
 let C0=0;for(let b=0;b<=q;b++)C0+=Math.min(Math.floor((b+1)/2),Math.max(0,b-T),C);
 return [piv.size-r,C0];
}
let ranks=0;
for(const [n,K] of [[29,9],[32,9],[36,8],[37,10],[39,10],[45,12]])for(const p of [47,53]){
 for(let J=(K>>1)+1;J<n-(K>>1);J+=2){
 const [r,c]=actual(n,K,J,p);assert.equal(r,c);ranks++;
 }}
for(let r=5;r<=12;r++){
 const q=2**(r-3),m=2**r;
 for(let i=1;i<=q;i++)assert.equal(bin(m,i)%2n,0n);
}
assert.deepEqual(actual(36,8,9,2),[0,6]);
assert.deepEqual(actual(36,8,9,47),[6,6]);
console.log(detChecks+' integer determinant checks, '+ranks+' direct graded ranks, 8 zero-increment characteristic-two families');
