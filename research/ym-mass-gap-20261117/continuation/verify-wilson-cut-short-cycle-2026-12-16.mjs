// Finite positive-transfer comparator for the failure of short-cycle cut tests.
const n=11,F=65521,I=(i,j)=>((j-i+16)%11)-5;
const make=(fn)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>fn(i,j)));
const mul=(A,B)=>make((i,j)=>A[i].reduce((s,v,k)=>s+v*B[k][j],0));
const mod=x=>((x%F)+F)%F;
const inv=x=>{let a=mod(x),b=1,k=F-2;while(k){if(k&1)b=mod(a*b);a=mod(a*a);k>>=1;}return b;};
let checks=0;const yes=x=>{if(!x)throw Error('assertion '+checks);checks++;};
const B=[],E=[];
for(let i=0;i<n;i++)for(let j=i;j<n;j++){B.push([i,j]);if(i!==j)E.push([i,j]);}
const basis=B.map(([p,q])=>make((i,j)=>+(i===p&&j===q||i===q&&j===p)));
function solve(A){
 let r=0,pv=[];for(let j=0;j<A[0].length-1&&r<A.length;j++){
  const k=A.findIndex((row,i)=>i>=r&&row[j]!==0);if(k<0)continue;[A[k],A[r]]=[A[r],A[k]];
  const f=inv(A[r][j]);A[r]=A[r].map(x=>mod(x*f));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j]){
   const g=A[i][j];A[i]=A[i].map((x,q)=>mod(x-g*A[r][q]));}
  pv.push(j);r++;
 }
 yes(pv.length===E.length);
 const y=Array(B.length).fill(0);pv.forEach((j,i)=>y[j]=A[i].at(-1));return y;
}
let shortAtZero=0,longAtZero=0;
for(const scale of [100,500,1000,10000,100000]){
 for(const eps of [0,1]){
  // T is divided by scale; diagonal 10,20,...,110; adjacent edges 1.
  // Work with integer-scaled matrices, retaining exactly the same support.
  const T=make((i,j)=>(i===j?(i+1)*10*scale:Math.abs(I(i,j))===1?scale:0)+eps),K=mul(T,T);
  for(const row of K) for(const v of row) if (!Number.isSafeInteger(v)) throw Error('unsafe integer');
  const A=make((i,j)=>mod(mod(K[i][j])*I(i,j)));
  const ts=T.map(row=>row.map(mod));
  const C=basis.map(b=>{const l=mul(b,ts),r=mul(ts,b);return make((i,j)=>mod(l[i][j]-r[i][j]));});
  const s=solve(E.map(([i,j])=>[...C.map(c=>c[i][j]),A[i][j]]));
  const P=make((i,j)=>mod(basis.reduce((v,b,k)=>v+s[k]*b[i][j],0)));
  const pT=mul(P,ts),Tp=mul(ts,P);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   yes(mod(pT[i][j]-Tp[i][j])===A[i][j]);
   if(eps===0)yes((K[i][j]!==0)===(Math.abs(I(i,j))<=2));
  }
  if(eps!==0)continue;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++){
   if(Math.abs(I(i,j))<=2&&Math.abs(I(j,k))<=2&&Math.abs(I(k,l))<=2&&Math.abs(I(l,i))<=2){
    yes(I(i,j)+I(j,k)+I(k,l)+I(l,i)===0);shortAtZero++;
   }
  }
  const sums=(path)=>path.slice(1).reduce((s,j,k)=>{yes(K[path[k]][j]>0);return s+I(path[k],j)},0);
  yes(sums([0,2,4,6])-sums([0,9,7,6])===11);longAtZero++;
  yes(sums([...Array(n).keys(),0])===11);
 }
}
console.log(JSON.stringify({checks,shortAtZero,longAtZero,finiteField:F}));
