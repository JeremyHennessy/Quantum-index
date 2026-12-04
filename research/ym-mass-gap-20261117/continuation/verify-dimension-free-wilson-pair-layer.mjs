// Exact rational finite-state checks of tensorization, plus explicit torus geometry.
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const frac=(a,b=1n)=>{const g=gcd(a,b);return [a/g,b/g];};
const add=([a,b],[c,d])=>frac(a*d+b*c,b*d), mul=([a,b],[c,d])=>frac(a*c,b*d);
const EQ=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zero=[0n,1n],one=[1n,1n];
const states=[[-1,-1],[-1,1],[1,-1],[1,1]];
const E=[3n,1n,1n,3n].map(v=>frac(v,8n));
const V=[1n,-1n,-1n,1n].map(v=>frac(v,16n));
const Q=E.map((u,i)=>add(u,mul(V[i],frac(1n,9n))));
const delta=frac(1n,9n);
const shifted=t=>E.map((u,i)=>add(u,mul(V[i],t)));
const value=s=>frac(BigInt(s[0]*s[1]));
const local=w=>w.reduce((z,x,i)=>add(z,mul(x,value(states[i]))),zero);
const power=(a,k)=>Array.from({length:k}).reduce(x=>mul(x,a),one);
for(const t of [frac(-1n),zero,delta,one]){const a=shifted(t);if(a.some(x=>x[0]<0n)||!EQ(a.reduce(add,zero),one))throw Error('cone');}
if(Q.some((x,i)=>!EQ(x,shifted(delta)[i])))throw Error('interpolation');
function brute(w,K){
 let out=zero;
 const recur=(i,a,p)=>{if(i===K){out=add(out,mul(a,p));return;}for(let j=0;j<4;j++)recur(i+1,mul(a,w[j]),mul(p,value(states[j])));};
 recur(0,one,one);return out;
}
let tests=0;
for(const t of [frac(-1n),frac(-3n,7n),zero,delta,frac(17n,21n),one]){
 const w=shifted(t),m=local(w);
 if(!EQ(m,add(frac(1n,2n),mul(t,frac(1n,4n)))))throw Error('coupled moment');
 for(let K=1;K<=7;K++){if(!EQ(power(m,K),brute(w,K)))throw Error('tensor');tests++;}
 for(const n of [7n,105n,4096n]){
  // Average XY over blocks has total degree two, regardless of number of blocks.
  const coefficients=Array(3).fill(zero);coefficients[0]=frac(n,2n);coefficients[1]=frac(n,4n);
  const polynomial=mul(frac(1n,n),add(coefficients[0],mul(t,coefficients[1])));
  if(!EQ(polynomial,m))throw Error('hit degree');
  tests++;
 }
}
let geom=0;
for(const [n1,n2,n3] of [[4,4,4],[8,6,6],[12,8,10],[20,16,14]]){
 const sides=[n1,n2,n3],sel=([i,j,k])=>i%4<2&&(j+k)%2===0;
 let tally=0;
 for(let i=0;i<n1;i++)for(let j=0;j<n2;j++)for(let k=0;k<n3;k++)if(sel([i,j,k])){
  const v=[i,j,k],ns=[];
  for(let d=0;d<3;d++)for(const s of [-1,1]){const c=[...v];c[d]=(c[d]+s+sides[d])%sides[d];if(sel(c))ns.push(c);}
  if(ns.length!==1||ns[0][0]!== (i^1))throw Error('matching');tally++;geom++;
 }
 if(tally*4!==n1*n2*n3)throw Error('density');
}
console.log(JSON.stringify({tests,geom}));
