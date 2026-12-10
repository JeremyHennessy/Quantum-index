// node verify-three-cross-fatpoint-nonpower.mjs
// Algebra tests with exact BigInts, plus independent direct finite-field jet ranks.
import assert from 'node:assert/strict';
const f=(a,k)=>{let b=1n;for(let j=0;j<k;j++)b*=a-BigInt(j);return b;};
let cases=0,exceptional=0;
for(let m=2n;m<=112n;m++)for(let p=1n;p<m;p++){
 const M=m+p, t=m*p;
 // f_3 - (M-2)(T+1) f_2 = mp(2T-1), coefficientwise.
 const a=[t,-f(M,2),f(M,2),0n];
 const b=[t*(M-3n),-M*((M-1n)*(M-2n)-t),0n,f(M,3)];
 const rem=b.map((x,i)=>x-(M-2n)*(a[i]+(a[i-1]??0n)));
 assert.deepEqual(rem,[-t,2n*t,0n,0n]);
 if((m-p)**2n===M){
  for(let k=0;k<=3;k++)assert.equal((f(m,k)+f(p,k))*2n**BigInt(k),2n*f(M,k));
  assert.equal(f(M,4)-8n*(f(m,4)+f(p,4)),2n*M*(M-1n));
  exceptional++;
 }
 cases++;
}
function ranks(q,J){
 const n=8*q,R=3*q-1,d=n+q-J,m=n-q,P=1009,W=R+1,len=W*(q+1);
 const choose=Array.from({length:n+1},(_,i)=>Array(i+1).fill(1));
 for(let i=2;i<=n;i++)for(let j=1;j<i;j++)choose[i][j]=(choose[i-1][j-1]+choose[i-1][j])%P;
 const c=(i,j)=>choose[i]?.[j]??0, mod=x=>(x%P+P)%P;
 const inv=new Int32Array(P);inv[1]=1;for(let n=2;n<P;n++)inv[n]=mod(-Math.floor(P/n)*inv[P%n]);
 function row(src,a,b){
  const v=new Int32Array(len);
  for(let Y=b;Y<=q;Y++)for(let X=a;X<=R;X++){
   const i=X-a,j=Y-b,deg=src===1?d-a-b:m;
   v[Y*W+X]=mod((i%2?-1:1)*c(deg,i)*c(src===2?d-a-b:deg-i,j));
  }
  return v;
 }
 function solver(){
  const p=Array(len).fill(null);let r=0;
  return {get rank(){return r},add(x){
   for(let i=0;i<len;i++)if(x[i]){
    if(!p[i]){let k=inv[x[i]];for(let j=i;j<len;j++)x[j]=mod(x[j]*k);p[i]=x;r++;return;}
    let k=x[i];for(let j=i;j<len;j++)x[j]=mod(x[j]-k*p[i][j]);
   }
  }};
 }
 const original=solver(),relaxed=solver();
 for(let src=0;src<3;src++){
  for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)original.add(row(src,a,b));
  if(src===1)var old=original.rank;
 }
 // S_d multiplier without low-carrier caps, for the two old directions only.
 for(const src of [0,1])for(let b=0;b<=q;b++)for(let a=0;a<=Math.min(R,d-b);a++)relaxed.add(row(src,a,b));
 assert.equal(original.rank-old,Math.floor((q+1)**2/4));
 assert.equal(relaxed.rank,len);
 return {q,J,old,third:original.rank,relaxed:relaxed.rank};
}
const samples=[];
for(let q=4;q<=9;q++){
 const lo=2*q+1,hi=Math.min(7*q-1,8*q+1-Math.ceil(3*q/2));
 for(const J of new Set([lo,5*q+1,hi-1,hi]))samples.push(ranks(q,J));
}
console.log(JSON.stringify({polynomialPairs:cases,thirdOrderExceptions:exceptional,jetCases:samples.length,first:samples[0],last:samples.at(-1)}));
