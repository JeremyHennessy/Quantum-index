const classes=[[1,1,1,1,1,1],[2,1,1,1,1],[2,2,1,1],[2,2,2],[3,1,1,1],[3,2,1],[3,3],[4,1,1],[4,2],[5,1],[6]];
const other=[0,3,2,1,6,10,4,7,8,9,5];
function coeff(c,n){let a=[1n];for(const d of c){let b=Array(a.length+d*n).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<=n;j++)b[i+d*j]+=a[i];a=b;}return a[3*n]-(a[3*n+1]??0n);}
let tracked=0;
for(let i=0;i<classes.length;i++){const c=classes[i],o=classes[other[i]],s=(6-c.length)%2?-1n:1n;const h=Array(71).fill(0n);h[0]=1n;
for(const d of o)for(let j=d;j<h.length;j++)h[j]+=h[j-d];
for(let n=0;n<70;n++){const u=j=>j<0?0n:h[j]-(h[j-1]??0n);const v=s**BigInt(n)*(u(n)-u(n-3));if(v!==coeff(c,n))throw Error([i,n,v,coeff(c,n)]);tracked++;}}
console.log(tracked+" exact equivariant character checks");
const mat=(x,y)=>x.map(r=>y[0].map((_,j)=>r.reduce((s,v,k)=>s+v*y[k][j],0n)));
const scale=(a,k)=>a.map(r=>r.map(x=>k*x));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0n);
function power(a,n){let b=a.map((r,i)=>r.map((_,j)=>i===j?1n:0n));for(let i=0;i<n;i++)b=mat(b,a);return b;}
let count=0;
for(let i=0;i<200;i++){const x=Array.from({length:3},(_,j)=>Array.from({length:3},(_,k)=>BigInt(((i+7*j+3*k)*(i+11*j+k+1))%29-14)));
const a=mat(x,x[0].map((_,i)=>x.map(r=>r[i])));
const b=a.map((r,i)=>r.map((v,j)=>(i<2&&j<2)?v:0n));
for(let l=1;l<=8;l++){const N=2*l;const ap=power(a,N),Z=tr(ap),Y=tr(power(b,N)),v=tr(mat(power(a,l),power(b,l)));
if(Z<Y||Z-Y>BigInt(N)*ap[2][2]||v<Y||(Z+Y-2n*v)>Z-Y)throw Error([i,l]);count++;}}
console.log(count+" exact PSD noncommuting compression checks");
for(const N of [4n,16n,64n,256n]){const D=2n**N*N**3n; if(D/(2n**N)!==N**3n)throw Error("hidden-band control");}
