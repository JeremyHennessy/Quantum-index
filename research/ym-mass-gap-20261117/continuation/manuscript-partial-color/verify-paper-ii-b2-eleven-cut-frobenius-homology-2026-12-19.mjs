// Exact finite checks; the all-grade proof is in the companion.
let checks=0;
const chk=(c,m)=>{if(!c)throw Error(m);checks++};
const bracket=(a,b)=>a[0]*b[1]-a[1]*b[0];
const mod=(a,p)=>(a%p+p)%p;
for(const p of [2n,3n,5n,7n,11n,13n,17n,19n,31n,101n]){
 for(let m=p;m<200n;m*=p){
  if(m<7n)continue;
  const q=Number(m/7n), n=Number(m)+q;
  chk(q===Math.floor(n/8)&&2*Number(m)>n,'literal cutoff');
  let pivots=new Set();
  for(let l=0;l<q;l++)for(let i=0;i<=l;i++)for(let j=0;j<=l-i;j++){
   const e=l-i-j, B=q-l, A=i, C=q-l+j, f=Number(m)-q+l;
   chk([q-i+i,q-j+j,A+C+e,q-i+A+B+f,q-j+C+f,i+j+B+e].every((v,k)=>v===[q,q,q,n,n,q][k]),'carrier degrees');
   const u=q-l+i+j;
   chk(f<Number(m)&&u<Number(m),'surviving quotient coefficient');
   const key=[f,u,i,j].join(',');
   chk(!pivots.has(key),'distinct pivot');pivots.add(key);
  }
  chk(pivots.size===q*(q+1)*(q+2)/6,'cubic family');
  for(let k=0n;k<24n;k++){
   const a=[1n,0n],d=[0n,1n],X=[k,k*k-7n],Y=[k+3n,2n-k];
   const A=bracket(X,Y)*bracket(a,d),B=bracket(X,a)*bracket(Y,d),C=bracket(X,d)*bracket(Y,a);
   chk(A-B+C===0n&&mod(A**m-B**m+C**m,p)===0n,'signed Frobenius cycle');
   const u=k,w=k+5n,b=[1n,u],c=[1n,u+w];
   chk(bracket(b,c)===w&&bracket(a,b)===u&&bracket(a,c)===u+w&&bracket(b,d)===1n,'axis chart');
   chk(mod((u+w)**m-u**m-w**m,p)===0n,'powered change of normal variable');
  }
 }
}
console.log(checks+' exact assertions');
