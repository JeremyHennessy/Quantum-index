
const prime=1000003,q=191,mod=x=>((x%prime)+prime)%prime;
function pow(x,n){let v=1;for(;n;n=Math.floor(n/2),x=x*x%prime)if(n%2)v=v*x%prime;return v}
const rise=(a,k)=>{let v=1;for(let i=0;i<k;i++)v=v*mod(a+i)%prime;return v};
const fall=(a,k)=>{let v=1;for(let i=0;i<k;i++)v=v*mod(a-i)%prime;return v};
const binom=(n,k)=>k<0||k>n?0:fall(n,k)*pow(rise(1,k),prime-2)%prime;
function rank(A,n){let z=0;for(let c=0;c<n;c++){let k=z;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[k],A[z]]=[A[z],A[k]];let row=A[z],iv=pow(row[c],prime-2);for(let j=c;j<n;j++)row[j]=row[j]*iv%prime;for(let i=z+1;i<A.length;i++){let ri=A[i],m=ri[c];if(!m)continue;ri[c]=0;for(let j=c+1;j<n;j++)ri[j]=(ri[j]+prime*prime-m*row[j])%prime;}z++;}return z}
let total=0;
for(let h=0;h<=6;h++)for(let delta=0;7-h-2*delta>0;delta++){
 const D=7-h-2*delta,j=q-delta,r=q+1,f=j-D+1,n=8*q+h,L0=f+2*r-j,M=L0+f-1,N=6*D+2;
 if(f<=N)throw Error("range");
 let cols=[];for(let p=0;p<=N;p++)for(let d=0;d<=Math.min(2*p,2*D-2);d++)cols.push([p,d]);
 let A=[];for(let l=1;l<=N;l++)for(let s=1;s<=l;s++){let y=M+s,row=new Float64Array(cols.length);let pc=Array(N+1).fill(0);for(let p=0;p<=l;p++){let eta=p-D+1,den=fall(f+s-1,p);if(!den)throw Error("zero denominator");pc[p]=mod((p%2?-1:1)*binom(r,l-p)*(eta>=0?rise(n-y+1,eta):rise(y+1,-eta))%prime*pow(den,prime-2));}
 for(let k=0;k<cols.length;k++){let [p,d]=cols[k];row[k]=pc[p]*pow(s,d)%prime;}A.push(row)}
 const rk=rank(A,cols.length);if(rk!==cols.length)throw Error("rank failed "+[h,delta,D,rk,cols.length]);console.log(h,delta,D,A.length,rk);total++;
}
console.log("PASS",total,"nonzero rational minors at common exact integer q=191")
