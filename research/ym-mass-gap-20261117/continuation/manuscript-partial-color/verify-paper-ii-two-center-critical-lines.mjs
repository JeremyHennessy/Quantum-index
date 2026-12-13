// Independent checks: exact binomial minors, explicit fixed-coordinate differential division,
// then modular ranks of both center equations (not a replacement for the symbolic proof).
const assert=(x,m)=>{if(!x)throw Error(m)},prime=65521,mod=x=>((x%prime)+prime)%prime;
function ch(n,k){if(k<0||k>n)return 0n;let b=1n;for(let j=1;j<=k;j++)b=b*BigInt(n-j+1)/BigInt(j);return b}
function det(a){let prev=1n;for(let k=0;k<a.length-1;k++){const p=a[k][k];assert(p!==0n,"positive initial principal minor");for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++){const n=p*a[i][j]-a[i][k]*a[k][j];assert(n%prev===0n,"Bareiss division");a[i][j]=n/prev}prev=p}return a.at(-1).at(-1)}
let minors=0,diagRatios=0,mobiusControls=0,whole=[],opsChecks=0;
for(let q=1;q<=34;q++){
 for(let d=0;d<=q;d++){assert(det(Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>ch(q+1,q-d+i-j))))>0n,"opposite determinant");minors++}
 const fall=(x,h)=>{let a=1n;for(let j=0;j<h;j++)a*=BigInt(x-j);return a};
 const m=4*q+3,h=3*(q+1);assert(fall(m+q,h)>fall(m,h)&&fall(m,h)>0n,"no scalar center diagonal ratio");diagRatios++;
 for(let w=3;w<=q;w++){
  const dl=(j)=>fall(4*q+2+j,h),a=dl(w),b=dl(0),c=dl(w-1),d=dl(1);
  assert(a>b&&c>d&&(a-b)*(c+d)>(c-d)*(a+b),"T increasing");
  assert(BigInt(w-2)*(a-b)*(c+d)<BigInt(w)*(c-d)*(a+b),"T(x)/x strictly decreasing");
  mobiusControls++;
 }
}
function pow(x,n){let y=1;for(;n;n>>=1,x=mod(x*x))if(n&1)y=mod(x*y);return y}
const fl=(x,n)=>{if(x<n)return 0;let t=1;for(let j=0;j<n;j++)t=mod(t*(x-j));return t}
function parts(m,z){return Array.from({length:m+1},(_,k)=>mod(Number(ch(m,k)%BigInt(prime))*pow(z,m-k)*(k%2?-1:1)))}
function op(q,d,z){
 const s=q+1,m=4*q+3-d,part=parts(m,z),div=parts(q-d,z),D=Array.from({length:q+1},()=>Array(q+1).fill(0));
 for(let l=0;l<=q;l++){
  let a=Array(2*q-d+1).fill(0);
  for(let k=0;k<=m;k++)for(let b=0;b<=s;b++){
   const i=k+l,m1=s+b,m0=2*s-b,r=i-m1;
   if(r<0||r>=a.length||m+q-i<m0)continue;
   a[r]=mod(a[r]+mod(part[k]*fl(i,m1))*mod(fl(m+q-i,m0)*Number(ch(s,b)%BigInt(prime))));
  }
  for(let r=q;r>=0;r--){
   const t=mod(a[r+div.length-1]*div.at(-1));D[r][l]=t;
   for(let j=0;j<div.length;j++)a[r+j]=mod(a[r+j]-t*div[j]);
  }
  assert(a.every(x=>!x),"literal bracket power divides both-center derivative");opsChecks++;
 }
 return D;
}
function test(q,d){
 const s=q+1,dim=s*s*(d+1),width=2*dim, piv=new Map(),step=s*s;
 for(let z=2;z<=3*s+d+2;z++){
  const L=op(q,d,z),zn=Array.from({length:d+1},(_,i)=>pow(z,i));
  for(let a=0;a<s;a++)for(let b=0;b<s;b++){
   const row=new Int32Array(width);
   for(let j=0;j<s;j++)for(let k=0;k<=d;k++){
    row[k*step+a*s+j]=mod(L[b][j]*zn[k]);row[dim+k*step+j*s+b]=mod(-L[a][j]*zn[k]);
   }
   for(let i=0;i<width;i++)if(row[i]){
    if(!piv.has(i)){const u=pow(row[i],prime-2);for(let j=i;j<width;j++)row[j]=mod(row[j]*u);piv.set(i,row);break}
    const b0=row[i],r=piv.get(i);for(let j=i;j<width;j++)row[j]=mod(row[j]-b0*r[j]);
   }
  }
  if(piv.size===width)break;
 }
 return width-piv.size;
}
for(let q=0;q<=8;q++)for(let d=0;d<=Math.min(2,q);d++){
 const nullity=test(q,d);if(d===0&&q>=1)assert(nullity===0,"critical line checks");
 if(d===1&&q>=2)assert(nullity===0,"adjacent line and finite base grades");
 if(d===0&&q===0)assert(nullity===1,"separate q0 comparator");
 whole.push([q,d,nullity]);
}
console.log({minors,diagRatios,mobiusControls,opsChecks,whole});

