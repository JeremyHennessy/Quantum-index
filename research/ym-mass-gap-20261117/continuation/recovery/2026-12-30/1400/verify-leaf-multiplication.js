
let checks=0,cases=0,samples=0;function ck(x){if(!x)throw Error("bad "+checks);checks++}
const dim=(M,d)=>d<0?0:Math.max(0,Math.min(M-1,d)-Math.max(0,d-M+1)+1);
for(let q=8;q<=160;q++)for(let h=0;h<8;h++){
 let n=8*q+h,r=q+1,E=n-3*r,N=n+r,m=n-q;
 // all relevant J unique; each central j uses a subset.
 for(let J=E-2*q;J<=E+2*q;J+=2){
  const c=(N-J)/2,M=m-c,ell=Math.min(2*r,c),L=Math.max(0,J-M+1),U=Math.min(J,M-1,2*M-2-J),Q=Math.max(0,U-L+1);
  const K=Math.max(0,U-Math.max(L,2*M-1-J-ell)+1),expected=J<=E?Math.max(0,2*r-(E-J)):c;
  ck(Q===dim(M,J)-Math.min(dim(M,J-M),dim(M,J)));
  ck(K===expected);
  const rankMap=Math.min(dim(M,J),dim(M,J+ell)),rankIdealTarget=Math.min(dim(M,J-M),dim(M,J+ell));
  ck(Q-(rankMap-rankIdealTarget)===K);
  if(J>=E){const one=Math.max(0,U-Math.max(L,2*M-2-J)+1);ck(one===1)}
  cases++;
 }
}
// independent modular direct matrix multiplication by w^k, rank of image/target ideal.
const p=1000003,mod=x=>((x%p)+p)%p;function power(x,n){let z=1;while(n){if(n%2)z=z*x%p;x=x*x%p;n=Math.floor(n/2)}return z}
function bin(n,k){if(k<0||k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-k+i)%p*power(i,p-2)%p;return z}
function rk(A){if(!A.length)return 0;let n=A[0].length,z=0;for(let c=0;c<n&&z<A.length;c++){let j=z;while(j<A.length&&!A[j][c])j++;if(j===A.length)continue;[A[j],A[z]]=[A[z],A[j]];let a=A[z],iv=power(a[c],p-2);for(let k=c;k<n;k++)a[k]=a[k]*iv%p;for(let i=z+1;i<A.length;i++){let rr=A[i],m=rr[c];if(!m)continue;for(let k=c;k<n;k++)rr[k]=(rr[k]+p*p-m*a[k])%p}z++}return z}
function mat(M,d,k){let cols=[];let d1=d+k;for(let i=Math.max(0,d-M+1);i<=Math.min(M-1,d);i++){let row=new Float64Array(dim(M,d1));let st=Math.max(0,d1-M+1);for(let j=0;j<row.length;j++){let z=j+st-i;row[j]=mod((k-z)%2?-bin(k,z):bin(k,z))}cols.push(row)}return cols}
for(let q of [8,13,24])for(let h of [0,3,7]){
 const n=8*q+h,r=q+1,E=n-3*r,N=n+r,m=n-q;
 for(let J of [E-2*q,E-2,E,E+2,E+2*q]){
  let c=(N-J)/2,M=m-c;for(let ell of [1,Math.min(2*r,c)]){
   let Q=dim(M,J)-rk(mat(M,J-M,M));
   let K= Q-(rk(mat(M,J,ell))-rk(mat(M,J-M,M+ell)));
   let L=Math.max(0,J-M+1),U=Math.min(J,M-1,2*M-2-J);
   ck(K===Math.max(0,U-Math.max(L,2*M-1-J-ell)+1));samples++
  }
 }
}
console.log("PASS",checks,"assertions",cases,"actual J sectors",samples,"exact modular multiplication/ideal rank tests")
