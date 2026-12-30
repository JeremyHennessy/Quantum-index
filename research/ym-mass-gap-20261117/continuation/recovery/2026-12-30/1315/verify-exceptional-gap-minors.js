
const p=1000003,q=191,mod=x=>((x%p)+p)%p;function pw(x,n){let v=1;x=mod(x);for(;n;n=Math.floor(n/2),x=x*x%p)if(n%2)v=v*x%p;return v}
function rise(x,k){let z=1;for(let i=0;i<k;i++)z=z*mod(x+i)%p;return z}
function fall(x,k){let z=1;for(let i=0;i<k;i++)z=z*mod(x-i)%p;return z}
function bin(n,k){return k<0||k>n?0:fall(n,k)*pw(rise(1,k),p-2)%p}
function rank(A,n){let z=0;for(let c=0;c<n;c++){let k=z;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[k],A[z]]=[A[z],A[k]];let a=A[z],iv=pw(a[c],p-2);for(let j=c;j<n;j++)a[j]=a[j]*iv%p;for(let i=z+1;i<A.length;i++){let rr=A[i],m=rr[c];if(!m)continue;rr[c]=0;for(let j=c+1;j<n;j++)rr[j]=(rr[j]+p*p-m*a[j])%p}z++;if(z===n)break}return z}
let cases=[];for(let h=0;h<=5;h++)for(let t=0;t<6-h;t++)for(let de=0;de<6-h-t;de++){let ell=6-h-t-de,D=7-h-2*de;if(D>0)cases.push({h,t,de,ell,D,g:ell-1})}
cases.sort((a,b)=>a.D-b.D||a.g-b.g);
let full=0,count=0;for(let {h,t,de,ell,D,g} of cases){
 let j=q-de,r=q+1,n=8*q+h,f=j-D+1,L0=f+2*r-j,M=L0+f-1,N=4*D+2*g+1;
 if(D<=3)N=6*D+2*g+2;
 let cols=[];for(let z=0;z<=N;z++)for(let d=0;d<=Math.min(2*z,2*D-2)+g;d++)cols.push([z,d]);
 if(f<=N+g)throw Error("range");
 let A=[];for(let l=1;l<=N;l++)for(let s=1;s<=l;s++){
  let y=M+s,row=new Float64Array(cols.length);let coeff=Array(l+1);
  for(let z=0;z<=l;z++){let eta=z-D+1,den=fall(f+s-1,z+g);if(!den)throw Error("denominator");coeff[z]=mod((z%2?-1:1)*bin(r,l-z)*(eta>=0?rise(n-y+1,eta):rise(y+1,-eta))%p*pw(den,p-2))}
  let v=1,zprev=-1;for(let k=0;k<cols.length;k++){let [z,d]=cols[k];if(z>l)break;if(z!==zprev)v=1;else v=v*s%p;zprev=z;row[k]=coeff[z]*v%p}A.push(row)
 }
 let rk=rank(A,cols.length);count++;if(rk===cols.length)full++;
 console.log(h,t,de,ell,D,g,N,rk,cols.length);
}
console.log("TOTAL",count,"FULL",full)
