// Literal two-center polynomial expansion, then exact integer row elimination.
const C=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v};
const fall=(n,k)=>{let v=1n;for(let j=0;j<k;j++)v*=BigInt(n-j);return v};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const primitive=row=>{const g=row.reduce(gcd,0n);return g>1n?row.map(x=>x/g):row};
function rank(A,w){
 let r=0;
 for(let j=0;j<w;j++){
  const i=A.findIndex((a,k)=>k>=r&&a[j]!==0n);if(i<0)continue;
  [A[i],A[r]]=[A[r],A[i]];
  for(let k=r+1;k<A.length;k++)if(A[k][j]){
   const v=A[k][j],d=A[r][j];A[k]=primitive(A[k].map((x,l)=>d*x-v*A[r][l]));
  }r++;
 }return r;
}
function ker(m,q,r,a,b,c,d){
 let loss=0;
 for(let w=0;w<=q+r;w++){
  const cols=[];for(let i=0;i<=q;i++)if(w-i>=0&&w-i<=r)cols.push(i);
  const rows=new Map();
  cols.forEach((i,k)=>{for(let j=0;j<=m;j++){
   const y=i+j,z=w-i+m-j,x=m+q-y,t=m+r-z;
   if(x<a||y<b||t<c||z<d)continue;
   const u=y-b;if(!rows.has(u))rows.set(u,cols.map(()=>0n));
   rows.get(u)[k]=(-1n)**BigInt(j)*C(m,j)*fall(x,a)*fall(y,b)*fall(t,c)*fall(z,d);
  }});
  loss+=cols.length-rank([...rows.values()],cols.length);
 }return loss;
}
let count=0;
for(let m=0;m<=5;m++)for(let q=0;q<=3;q++)for(let r=0;r<=3;r++)
for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3;d++){
 const need=Math.max(a+c,b+d,a+b-Math.max(q-r,0),c+d-Math.max(r-q,0));
 if((ker(m,q,r,a,b,c,d)===0)!==(m>=need))throw Error([m,q,r,a,b,c,d]);count++;
}
let edge=0;
for(let q=0;q<=14;q++)for(let B=0;B<=q+1;B++){
 const s=q+1;if(ker(2*s-1,q,q,s,B,s,B)!==(B===s?2*q+1:q+1))throw Error([q,B]);edge++;
}
if(ker(2,2,2,2,2,0,0)===0)throw Error("pair-only bound is false");
console.log({exact_parameter_cases:count,threshold_kernel_cases:edge});
