import assert from 'node:assert/strict';
let tests=0; const eq=(a,b)=>{assert.equal(a,b);tests++};
const rng=(lo,hi)=>Array.from({length:Math.max(0,hi-lo+1)},(_,i)=>lo+i);
const C=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r};
const rank=(M)=>{let a=M.map(r=>r.slice()),k=0;for(let j=0;j<(a[0]?.length??0)&&k<a.length;j++){let p=k;while(p<a.length&&a[p][j]===0n)p++;if(p===a.length)continue;[a[p],a[k]]=[a[k],a[p]];for(let i=k+1;i<a.length;i++)if(a[i][j]!==0n){let x=a[i][j],y=a[k][j];for(let l=j;l<a[i].length;l++)a[i][l]=y*a[i][l]-x*a[k][l]}k++}return k};
const rect=(m,L,U,I,J)=>rng(L,U).map(x=>rng(I,J).map(i=>C(m,x-i)));
for(let m=0;m<=9;m++)for(let L=-2;L<=7;L++)for(let U=L-1;U<=8;U++)
 for(let I=-2;I<=6;I++)for(let J=I-1;J<=7;J++){
  eq(rank(rect(m,L,U,I,J)),Math.max(0,Math.min(U-L+1,J-I+1,J+m-L+1,U-I+1)));
 }
const losses=(q,n,d,e)=>{let m=n-q,B=q+1-e,t=3*(q+1)-d,l=0;for(let u=0;u<=2*q;u++){
  let I=Math.max(0,u-q),J=Math.min(q,u);
  let L=Math.max(B,m+u-(n-t)),U=Math.min(n-t,m+u-B);
  l+=J-I+1-rank(rect(m,L,U,I,J));
 }return l};
for(const [q,n,d,l] of [[3,24,0,10],[3,25,0,7],[3,26,0,4],[3,24,1,4],[4,32,0,9],[4,33,0,5],[5,40,0,6]])for(let e=0;e<=q;e++)eq(losses(q,n,d,e),l);
for(let q=1;q<=10;q++)for(let s=1;s<=q+1;s++)for(let B=1;B<=s;B++)
 for(let m=0;m<=2*s+2;m++){let n=m+q,d=0;for(let u=0;u<=2*q;u++){
  let I=Math.max(0,u-q),J=Math.min(q,u),L=Math.max(B,m+u-n+s),U=Math.min(n-s,m+u-B);
  d+=J-I+1-rank(rect(m,L,U,I,J));
 }eq(d===0,m>=2*s)}
const A=rect(3,1,2,0,1);
eq(rank(A),2);eq(rank(A.map(r=>r.map(x=>x%2n))),1);
const B=rect(5,2,3,0,1);
eq(rank(B),2);eq(rank(B.map(r=>r.map(x=>x%5n))),0);
console.log(JSON.stringify({tests},null,2));