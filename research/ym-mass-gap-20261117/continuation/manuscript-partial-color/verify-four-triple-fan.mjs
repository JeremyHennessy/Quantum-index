import assert from "node:assert/strict";
const p=1000003;
const mod=x=>((x%p)+p)%p;
function pow(x,n){let y=1;while(n){if(n&1)y=mod(y*x);x=mod(x*x);n>>=1;}return y;}
function rank(a){a=a.map(r=>[...r]);let r=0;
 for(let j=0;j<a[0].length&&r<a.length;j++){
  const i=a.findIndex((row,k)=>k>=r&&row[j]!==0);if(i<0)continue;
  [a[r],a[i]]=[a[i],a[r]];const t=pow(a[r][j],p-2);
  a[r]=a[r].map(v=>mod(v*t));
  for(let k=r+1;k<a.length;k++){const c=a[k][j];for(let l=j;l<a[k].length;l++)a[k][l]=mod(a[k][l]-c*a[r][l]);}r++;
 }return r;
}
function binaryFamily(r,a,lambdas){
 let bin=1;let coeff=[];
 for(let j=0;j<=a;j++){coeff.push(bin);bin=mod(bin*(a-j)*pow(j+1,p-2));}
 const rows=[];
 for(const x of lambdas)for(let h=0;h<=r-a;h++){
  const b=Array(r+1).fill(0);
  for(let j=0;j<=a;j++)b[h+j]=mod(coeff[j]*pow(x,j));rows.push(b);
 }
 return rows;
}
let cases=0;
for(let n=2;n<=33;n++)for(let K=0;K<n;K++){
 const R=2*Math.floor((n+K)/2);
 if(3*(R+1)>4*n)continue;
 for(let r=0;r<=2*n;r+=2){
  if(Math.abs(r-n)>K)continue;
  const a=Math.ceil((r+n-K)/2);
  const b=binaryFamily(r,a,[2,5,7,13]);
  assert.ok(b.length<=r+1);
  assert.equal(rank(b),b.length);
  cases++;
 }
}
console.log("Exact modular four-fan binary directness cases:",cases);
