const prime=1000003,mod=x=>((x%prime)+prime)%prime,inv=x=>{let a=x,b=prime,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}return mod(u)};let fac=[1];for(let i=1;i<=1000;i++)fac[i]=mod(fac[i-1]*i);const choose=(n,k)=>k<0||k>n?0:mod(mod(fac[n]*inv(fac[k]))*inv(fac[n-k])),fall=(n,k)=>k>n?0:mod(fac[n]*inv(fac[n-k]));
function rank(A,n){let i=0;for(let j=0;j<n&&i<A.length;j++){let k=i;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;[A[i],A[k]]=[A[k],A[i]];let u=inv(A[i][j]);for(let h=j;h<n;h++)A[i][h]=mod(A[i][h]*u);for(k=i+1;k<A.length;k++)if(A[k][j]){let v=A[k][j];for(let h=j;h<n;h++)A[k][h]=mod(A[k][h]-v*A[i][h]);}i++}return i}
let checks=0,seed=2201,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};let zero=0,positive=0;
for(let z=0;z<512;z++){
 let q=11+rand(45),h=rand(8),r=q+1,n=8*q+h,E=n-3*r,L=n-5*r,s=2*q+1,low=Math.max(0,6-h),upper=Math.ceil((q+7-h)/2);if(upper<=low)continue;
 let t=low+rand(upper-low),jmin=Math.floor((L-r-1)/3)+1,j=jmin+rand(q-jmin+1),a=L-2*j,d=n-j-6*r,f=Math.floor((L-r-j-1)/2)+1,P=2*j+2*r,U=2*(s-t)-a,D=P+(L-U)/2,l=Math.max(0,D-L),b=Math.min(P,D),R=2*j+1,kmin=Math.max(0,(L-U)/2),N=b-l+1;
 let lowi=Math.max(l,d),highi=Math.min(b,P-f),cols=Array.from({length:Math.max(0,highi-lowi+1)},(_,i)=>i+lowi),A=[];
 for(let o=l;o<=b-R;o++)A.push(cols.map(i=>mod(((i-o)%2?-1:1)*choose(R,i-o))));
 for(let k=0;k<kmin;k++)A.push(cols.map(i=>mod(fall(i,k)*inv(mod(mod(fac[i]*fac[P-i])*mod(fac[D-i]*fac[L-D+i]))))));
 let zz=Math.min(N,Math.max(0,Math.min(N,d-l))+Math.max(0,Math.min(N,b-(P-f)))),pred=Math.max(0,Math.min(R,N)-zz-kmin),actual=cols.length-rank(A,cols.length);
 if(pred!==actual)throw Error(JSON.stringify({q,h,j,t,pred,actual}));checks++;if(pred)positive++;else zero++;
}
console.log(JSON.stringify({checks,zero,positive,scope:"direct modular finite-difference plus positive factorial moment constraints; analytic dimension proof independent"}));
