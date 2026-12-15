// Exact binomial columns and modular ranks for the capped singlet slice.
const p=65521, inv=a=>{let r=1;for(let k=p-2;k;k>>=1,a=a*a%p)if(k&1)r=r*a%p;return r};
const choose=(n,j)=>{let r=1n;for(let k=1;k<=j;k++)r=r*BigInt(n+1-k)/BigInt(k);return r};
function rank(A){
 A=A.map(r=>r.slice());let h=0;for(let c=0;c<A[0].length&&h<A.length;c++){
  let i=A.findIndex((r,j)=>j>=h&&r[c]);if(i<0)continue;
  [A[i],A[h]]=[A[h],A[i]];let s=inv(A[h][c]);
  for(let j=h+1;j<A.length;j++){const x=A[j][c]*s%p;if(x)for(let l=c;l<A[0].length;l++)A[j][l]=(A[j][l]-x*A[h][l]%p+p)%p}h++
 }return h;
}
let models=0,cliffs=0;
for(let q=1;q<=24;q++)for(let n=2*q+1;n<=3*q+5;n++){
 const m=n-q,d=q+1, A=Array.from({length:n+1},()=>Array(3*d).fill(0));
 for(let j=0;j<=q;j++){
  A[j][j]=1;A[m+j][d+j]=1;
  for(let k=0;k<=m;k++)A[j+k][2*d+j]=(Number(choose(m,k)%BigInt(p))*(k%2?-1:1)+p)%p;
 }
 if(rank(A)!==Math.min(3*d,n+1)||rank(A.map(r=>r.slice(0,2*d)))!==2*d)throw Error('rank');
 models++;
 if(n===3*q+1||n===3*q+2)cliffs++;
}
for(let a=-5n;a<=5n;a++)for(let b=-5n;b<=5n;b++)if(a**3n*(a-2n*b)+b**3n*(2n*a-b)!==(a-b)**3n*(a+b))throw Error('literal relation');
console.log(JSON.stringify({models,cliffs,literal_evaluations:121}));
