// Exact rational class cosine tests, common denominators; Node ESM, no deps.
import assert from 'node:assert/strict';
let checks=0;
const ok=(x)=>{assert.ok(x);checks++}, abs=x=>x<0n?-x:x;
const pow=(x,n)=>x**BigInt(n), prod=xs=>xs.reduce((a,b)=>a*b,1n);
function phiScaled(n,u,L){
 if(n===0)return 1n;
 let a=1n,b=2n*u; // U_n(u/L)*L^n
 for(let i=2;i<=n;i++){[a,b]=[b,2n*u*b-L*L*a]}
 return b;
}
function pop(x){let t=0;while(x){x&=x-1;t++}return t}
function choose(n,k){let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z}
for(let J=1;J<=17;J++)for(let m=1;m<=6;m++)for(let seed=0;seed<37;seed++){
 const L=31n,N=BigInt(J+1),K=BigInt(J+3),den=N*K*pow(L,J+2);
 let us=Array.from({length:m},(_,i)=>BigInt((seed*17+i*i*11+J*i*7+m*13)%63-31));
 if(seed===0)us.fill(L);
 if(seed===1)us.fill(-L);
 const a=us.map(u=>phiScaled(J,u,L)*K*L*L);
 const b=us.map(u=>phiScaled(J+2,u,L)*N);
 for(let i=0;i<m;i++){ok(abs(a[i])<=den);ok(K*abs(a[i]-b[i])<=50n*(den-abs(a[i])))}
 const masks=Array.from({length:1<<m},(_,i)=>i);
 const q=masks.map(A=>prod(a.map((x,i)=>A&(1<<i)?b[i]:x)));
 for(let k=1;k<=m;k++){
  let ex=0n,alternating=0n,bern=0n,coef=0n;
  for(const S of masks){if(pop(S)!==k)continue;
   ex+=prod(a.map((x,i)=>S&(1<<i)?x-b[i]:x));
   bern+=prod(a.map((x,i)=>S&(1<<i)?den-abs(x):abs(x)));
   let A=S; while(true){alternating+=(pop(A)%2?-1n:1n)*q[A];coef++;if(!A)break;A=(A-1)&S}
  }
  ok(ex===alternating);ok(bern<=pow(den,m));
  ok(pow(K,k)*abs(ex)<=pow(50n,k)*bern);
  ok(coef===choose(m,k)*pow(2n,k));
 }
}
console.log(checks+' exact signed-witness assertions');
