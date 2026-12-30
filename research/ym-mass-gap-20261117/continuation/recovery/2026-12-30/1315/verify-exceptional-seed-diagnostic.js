
const p=1000003,q=191,mod=x=>((x%p)+p)%p;function pw(x,n){let v=1;x=mod(x);for(;n;n=Math.floor(n/2),x=x*x%p)if(n%2)v=v*x%p;return v}
function rise(x,k){let z=1;for(let i=0;i<k;i++)z=z*mod(x+i)%p;return z}
function fall(x,k){let z=1;for(let i=0;i<k;i++)z=z*mod(x-i)%p;return z}
function bin(n,k){return k<0||k>n?0:fall(n,k)*pw(rise(1,k),p-2)%p}
function rank(A,n){let z=0;for(let c=0;c<n;c++){let k=z;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[k],A[z]]=[A[z],A[k]];let a=A[z],iv=pw(a[c],p-2);for(let j=c;j<n;j++)a[j]=a[j]*iv%p;for(let i=z+1;i<A.length;i++){let rr=A[i],m=rr[c];if(!m)continue;rr[c]=0;for(let j=c+1;j<n;j++)rr[j]=(rr[j]+p*p-m*a[j])%p}z++}return z}
let count=0,fail=0;
for(let h=0;h<=5;h++)for(let t=0;t<6-h;t++)for(let de=0;de<6-h-t;de++){
 let ell=6-h-t-de,j=q-de,r=q+1,n=8*q+h,N=2*ell+3,cols=[];for(let F=0;F<=N;F++)for(let d=0;d<=F;d++)cols.push([F,d]);
 let A=[];
 for(let l=ell;l<=N;l++)for(let x=0;x<=l;x++)for(let swap=0;swap<2;swap++){
  let row=new Float64Array(cols.length);
  for(let w=0;w<=l;w++){let den=fall(j+x,w);if(!den)throw Error("den");let pref=mod((w%2?-1:1)*bin(r,l-w)*pw(den,p-2));for(let F=0;F<=w;F++){let factor=mod(pref*bin(r,w-F)%p*rise(n-x+1,w-F)%p*(swap&&F%2?-1:1)),X=swap?n-j-x+w:x-w+F;let start=F*(F+1)/2;for(let d=0;d<=F;d++)row[start+d]=mod(row[start+d]+factor*pw(X,d)%p)}}
  A.push(row);
 }
 let rk=rank(A,cols.length);if(rk!==cols.length)fail++;count++;console.log(h,t,de,ell,N,rk,cols.length)
}
console.log("total",count,"deficient",fail)
