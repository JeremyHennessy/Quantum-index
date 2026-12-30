// Independent modulo-prime raw row checks, not a substitute for positive-weight proof.
const p=1000003,mod=x=>((x%p)+p)%p;
const inv=x=>{let a=x,b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}return mod(u)};
const fac=[1];for(let i=1;i<=80;i++)fac[i]=mod(fac[i-1]*i);
const choose=(n,k)=>k<0||k>n?0:mod(mod(fac[n]*inv(fac[k]))*inv(fac[n-k]));
const fall=(n,k)=>k>n?0:mod(fac[n]*inv(fac[n-k]));
function rank(A,n){let i=0;for(let j=0;j<n&&i<A.length;j++){let k=i;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[i],A[k]]=[A[k],A[i]];let u=inv(A[i][j]);for(let h=j;h<n;h++)A[i][h]=mod(A[i][h]*u);for(k=i+1;k<A.length;k++)if(A[k][j]){let v=A[k][j];for(let h=j;h<n;h++)A[k][h]=mod(A[k][h]-v*A[i][h]);}i++}return i}
let seed=19301,random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n},checks=0,full=0;
for(let z=0;z<30000;z++){
 let n=4+random(25),b=2+random(18),c=random(30),r=1+random(Math.min(7,Math.floor(n/3),b)),D=random(n+b+1);
 let kmin=Math.max(0,D-n),kmax=Math.min(b,D),k0=kmin+random(kmax-kmin+1);
 let l0=Math.max(0,D-n+2*r),lmax=Math.min(b-r,D-r),d=Math.max(0,D-c);
 let ks=Array.from({length:kmax-k0+1},(_,i)=>k0+i),A=[];
 for(let l=l0;l<=lmax;l++){
  const row=ks.map(k=>{
   let w=l+r-k,coef= w<0||w>r?0:mod((w%2?-1:1)*choose(r,w));
   if(!coef)return 0;
   const scaled=mod(mod(fall(n-D+k,3*r-w)*fall(D-k,w))*mod(fall(b-k,w)*fall(k,r-w)));
   let out=mod(mod(fac[n-D+l-2*r]*fac[D-r-l])*mod(fac[b-r-l]*fac[l]));
   let inp=mod(mod(fac[n-D+k]*fac[D-k])*mod(fac[b-k]*fac[k]));
   if(mod(scaled*out)!==inp)throw Error("factorial");
   checks++;return coef;
  });A.push(row);
 }
 for(let j=0;j<d;j++)A.push(ks.map(k=>mod(fall(k,j)*inv(mod(mod(fac[n-D+k]*fac[D-k])*mod(fac[b-k]*fac[k]))))));
 if(d+k0-l0>=r){if(rank(A,ks.length)!==ks.length)throw Error("rank");full++}
}
console.log(JSON.stringify({checks,full,scope:"30,000 deterministic finite blocks, coefficient and full-rank checks mod 1000003"}));
