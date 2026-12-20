let checks=0, masks=0, cross=0;
function ok(x){if(!x)throw Error("assert "+checks);checks++}
const choose=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a};
function enumerate(l,r){
 const a=[];
 for(let m=0;m<(1<<l);m++){let b=0;for(let i=0;i<l;i++)b+=(m>>i)&1;if(b===r)a.push(m)}
 return a;
}
for(let l=4;l<=13;l++)for(let r=2;r<l;r++){
 const L=BigInt(l),R=BigInt(r),K=L-R,S=enumerate(l,r),C=BigInt(S.length);
 const counts=Array(l).fill(0n),pair=Array.from({length:l},()=>Array(l).fill(0n));
 for(const m of S){masks++;for(let i=0;i<l;i++)if(m&(1<<i)){counts[i]++;for(let j=0;j<l;j++)if(m&(1<<j))pair[i][j]++}}
 ok(C===choose(l,r));
 for(let i=0;i<l;i++){
  ok(counts[i]*L===C*R);
  for(let j=0;j<l;j++){if(i===j)ok(pair[i][j]===counts[i]);else ok(pair[i][j]*L*(L-1n)===C*R*(R-1n))}
 }
 for(let seed=0;seed<9;seed++){
  const A=counts.map((_,i)=>BigInt(((3*i*i+5*seed*i+7*seed)%29)-14)), G=counts.map((_,i)=>BigInt(((9*i*i+3*seed*i+2*seed)%17)-8));
  const sum=x=>x.reduce((a,b)=>a+b,0n),tot=sum(A),norm=sum(A.map(x=>x*x)),gtot=sum(G);
  let mean=0n,varnum=0n;
  for(const m of S){const z=sum(A.filter((_,i)=>m&(1<<i)))*L;mean+=z;varnum+=(z-R*tot)**2n}
  ok(mean===C*R*tot);
  ok(varnum*(L-1n)===C*R*K*(L*norm-tot*tot));
  // common denominator R*(R-1)*(L-1) times C; coefficient for i != j uses L*(L-1)^2.
  let exact=0n;
  for(let i=0;i<l;i++)for(let j=0;j<l;j++){const u=i===j?L*(R-1n)*(L-1n):L*(L-1n)**2n;exact+=A[i]*G[j]*pair[i][j]*u}
  ok(exact===C*R*(R-1n)*(L-1n)*tot*gtot);
  cross++;
 }
}
for(let b=2n;b<=60n;b++)for(let k=0n;k<=22n;k++){
 // Rational lower factor bounding the flat adjoint coefficient and <1.
 const a=6n*b-4n,B=6n*b;ok(a>0&&a<=B);ok(a**k<=B**k);
}
console.log(JSON.stringify({checks,masks,cross}));
