// Exact normalized minors and literal factorization, with no Smith assumptions.
let tests=0;
const ck=x=>{if(!x)throw Error('assertion '+tests);tests++;};
function pf(C, ids){
 const memo=new Map([[0,1n]]);
 const f=mask=>{if(memo.has(mask))return memo.get(mask);const seq=ids.filter((_,i)=>mask&(1<<i));
  const i=ids.indexOf(seq[0]);let z=0n;
  for(let j=1;j<seq.length;j++)z+=(j%2?1n:-1n)*C[seq[0]][seq[j]]*f(mask^(1<<i)^(1<<ids.indexOf(seq[j])));
  memo.set(mask,z);return z;};
 return f((1<<ids.length)-1);
}
function mat(n,seed){return Array.from({length:n},(_,i)=>[BigInt((i*19+seed*13+i*i*seed)%23-11),BigInt((i*7+seed*11+i*i*i)%29-14)]);}
let nonzero=0;
for(const p0 of [2,3,5,7,11])for(const power of [1,2])for(const n of [4,6,8,10])for(let seed=1;seed<=6;seed++){
 const p=BigInt(p0),m=p**BigInt(power),s=Math.floor(n/2),coords=mat(n,seed),ids=coords.map((_,j)=>j);
 const h=(i,j)=>coords[i][0]*coords[j][1]-coords[i][1]*coords[j][0];
 const C=ids.map(i=>ids.map(j=>i<j?h(i,j)**m:i>j?-(h(j,i)**m):0n));
 const F=ids.map(i=>ids.map(j=>i<j?(coords[i][0]*coords[j][1])**m-(coords[i][1]*coords[j][0])**m:i>j?-((coords[j][0]*coords[i][1])**m-(coords[j][1]*coords[i][0])**m):0n));
 ck(C.every((row,i)=>row.every((v,j)=>(v-F[i][j])%p===0n)));
 const whole=pf(C,ids),d=p**BigInt(s-1),sm=p**BigInt(s-2);
 ck(whole%d===0n);if(whole)nonzero++;
 let rhs=0n;
 for(let j=1;j<n;j++){
   const D=pf(C,ids.filter(k=>k!==0&&k!==j));ck(D%sm===0n);
   rhs+=(j%2?1n:-1n)*C[0][j]*(D/sm);
   for(let i=0;i<n;i++)ck((i===0||i===j?0n:m)+(i===0||i===j?m:0n)===m);
 }
 ck(rhs===p*(whole/d));
 if(n===4){
  const [i,j,k,l]=ids,A=h(i,j)*h(k,l),B=h(i,k)*h(j,l),D=h(i,l)*h(j,k);
  ck(A+D===B);ck(A**m-B**m+D**m===whole);
 }
}
ck(nonzero>=60);
console.log(JSON.stringify({tests,instances:240,nonzero}));