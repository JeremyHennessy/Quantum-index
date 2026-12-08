// Finite-field ranks of literal periodic cochain maps, not Fourier rank assumptions.
const P=65521, mod=x=>((x%P)+P)%P;
function inv(x){let r=1;for(let k=P-2;k;k>>=1,x=mod(x*x))if(k&1)r=mod(r*x);return r;}
function rank(mat,n){let r=0;for(let j=0;j<n;j++){
 let k=r;while(k<mat.length&&!mat[k][j])k++;if(k===mat.length)continue;
 [mat[r],mat[k]]=[mat[k],mat[r]];const q=inv(mat[r][j]);
 for(let i=r+1;i<mat.length;i++)if(mat[i][j]){let s=mod(mat[i][j]*q);for(let l=j;l<n;l++)mat[i][l]=mod(mat[i][l]-s*mat[r][l]);}r++;
 }return r;}
let checks=0;
function eq(a,b){if(a!==b)throw Error(JSON.stringify([a,b]));checks++;}
for(const N of [2,3])for(const twist of [[1,1,1,1],[2,1,1,1],[1,2,1,3],[2,3,5,7]]){
 const V=N**4, row=n=>Array.from({length:n},()=>0),D0=[],D1=[];
 function shift(x,i){let p=N**i;return Math.floor(x/p)%N===N-1?[x-(N-1)*p,twist[i]]:[x+p,1];}
 for(let x=0;x<V;x++)for(let i=0;i<4;i++){
   const [y,f]=shift(x,i),d=row(V);d[x]=P-1;d[y]=f;D0.push(d);
   for(let j=i+1;j<4;j++){
     const [z,g]=shift(x,j),b=row(4*V);
     b[4*y+j]=f;b[4*x+j]=P-1;b[4*z+i]=P-g;b[4*x+i]=1;D1.push(b);
   }
 }
 for(const r of D1)for(let j=0;j<V;j++){let z=0;for(let i=0;i<4*V;i++)z=mod(z+r[i]*D0[i][j]);eq(z,0);}
 const trivial=twist.every(x=>x===1);
 eq(rank(D0,V),V-(trivial?1:0));eq(rank(D1,4*V),trivial?3*(V-1):3*V);
}
console.log({checks,complexes:8});
