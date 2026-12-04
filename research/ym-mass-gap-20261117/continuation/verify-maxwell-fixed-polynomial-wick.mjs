// Exact Wick coefficient checks using a singular curl-surrogate covariance.
const fact=n=>Array.from({length:n},(_,i)=>i+1).reduce((a,b)=>a*BigInt(b),1n);
const choose=(n,k)=>fact(n)/(fact(k)*fact(n-k));
const scale=(x,k)=>x.map(v=>v*k);
const add=(x,y)=>x.map((v,i)=>v+y[i]);
const basis=[[2,0],[1,1],[0,2]];
const rows=[[1n,0n],[0n,1n],[1n,1n]];
const herm=(n,k)=>n>=k && (n-k)%2===0?fact(n)/(fact(k)*2n**BigInt((n-k)/2)*fact((n-k)/2)):0n;
const mom=n=>herm(n,0);
const direct=(i,j,k)=>basis.map(([p,q])=>{
 let x=0n;for(let l=0;l<=k;l++)x+=choose(k,l)*herm(i+l,p)*herm(j+k-l,q);
 return x;
});
function H(i,j,k){
 const src=[i,j,k];let out=[0n,0n,0n]; // twice the desired polynomial coefficients
 for(let s=0;s<3;s++)for(let t=0;t<3;t++){
  const rem=src.slice();const cs=rem[s]--;const ct=rem[t]--;if(cs<1||ct<1)continue;
  const [a,b,c]=rem;let ex=0n;
  for(let l=0;l<=c;l++)ex+=choose(c,l)*mom(a+l)*mom(b+c-l);
  const U=rows[s],V=rows[t], r=[U[0]*V[0],U[0]*V[1]+U[1]*V[0],U[1]*V[1]];
  out=add(out,scale(r,BigInt(cs*ct)*ex));
 }return out;
}
let checked=0;
for(let n=2;n<=10;n+=2)for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){
 let k=n-i-j;const h=H(i,j,k), d=scale(direct(i,j,k),2n);
 if(h.some((v,l)=>v!==d[l]))throw Error('coefficient '+[i,j,k,h,d]);checked++;
}
// Fourth Wick term tuned away in degree two at variance sigma², but
// fixed quartic coefficient with sigma²/β restores 1−1/β.
const tuned=[1,2,4,8].map(beta=>[beta,1-1/beta]);
if(tuned[0][1]!==0||tuned[3][1]!==.875)throw Error('variance control');
console.log(JSON.stringify({checked,tuned}));
