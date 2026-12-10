// Direct rank in the ORIGINAL x,y chart, not the Laurent coordinates or their staircase.
// Tested in two prime fields; analytic proof in the companion handles characteristic zero.
const cases=[];
for(let n=29;n<=49;n++)for(let K=0;K<=Math.floor(9*n/29)||n-3*K>=4;K++){
 const q=K>>1,k=K-((K-n)&1),R=(n-k)/2-1,C=Math.max(0,R-2*q-1);
 const Js=new Set([q+1,q+2,2*q-1,2*q,2*q+1,2*q+2,n-q-1]);
 for(const J of Js)if(J>=q+1&&J<=n-q-1&&((n+K+J)%5===0||(C<Math.floor((q+1)/2)&&J===2*q+1)))cases.push({n,K,J,q,R,C});
}
const assert=(ok,why)=>{if(!ok)throw Error(JSON.stringify(why));};
function test(P,{n,K,J,q,R,C}){
 const mod=x=>(x%P+P)%P;
 const bin=Array.from({length:n+1},(_,k)=>{const a=new Int32Array(k+1);a[0]=a[k]=1;return a;});
 for(let k=2;k<=n;k++)for(let i=1;i<k;i++)bin[k][i]=(bin[k-1][i-1]+bin[k-1][i])%P;
 const choose=(k,i)=>bin[k]?.[i]??0;
 const pow=(x,k)=>{let a=1;for(;k;k>>=1,x=x*x%P)if(k&1)a=a*x%P;return a;};
 const d=n+q-J,m=n-q,W=R+1,rows=W*(q+1);
 const piv=Array(rows).fill(null);
 let rk=0;
 for(let source=0;source<3;source++){
  for(let a=0;a<=q;a++)for(let b=0;b<=q;b++){
   const vec=new Int32Array(rows);
   for(let r=a;r<=R;r++)for(let t=b;t<=q;t++){
    const u=r-a,v=t-b,deg=source===1?d-a-b:m;
    vec[t*W+r]=mod((u&1?-1:1)*choose(deg,u)*choose(source===2?d-a-b:deg-u,v));
   }
   for(let i=0;i<rows;i++){
    if(!vec[i])continue;if(!piv[i]){const iv=pow(vec[i],P-2);for(let j=i;j<rows;j++)vec[j]=vec[j]*iv%P;piv[i]=vec;rk++;break;}
    const z=vec[i];for(let j=i;j<rows;j++)vec[j]=mod(vec[j]-z*piv[i][j]);
   }
  }
  if(source===1){
   let oldBound=(q+1)**2;
   for(let b=0;b<=q;b++)oldBound+=Math.min(q+1,R-q,J-q+b);
   assert(rk===oldBound,{n,K,J,rk,oldBound});
  }
 }
 const old=(q+1)**2+Array.from({length:q+1},(_,b)=>Math.min(q+1,R-q,J-q+b)).reduce((x,y)=>x+y,0);
 const test=Array.from({length:q+1},(_,b)=>Math.min(Math.floor((b+1)/2),Math.max(0,J-2*q+b-1),C)).reduce((x,y)=>x+y,0);
 const t=Math.min(Math.floor((q+1)/2),C),val=t*(q+1-t);
 assert(rk-old>=test,{n,K,J,rk,old,test});
 assert(rk-old===test,{n,K,J,rk,old,test});
 if(J>=2*q+1)assert(rk-old===val,{n,K,J,rk,old,val});
 const capacity=rows-Array.from({length:q+1},(_,b)=>Math.max(0,R-J-b)).reduce((x,y)=>x+y,0);
 assert(rk<=capacity,{n,K,J,rk,capacity});
 return {n,K,J,R,q,C,old,rank:rk,test,exactHigh:J>=2*q+1,entries:rows*3*(q+1)**2};
}
let counts={cases:cases.length,entries:0,exactHigh:0,narrowExact:0,exactBelowHigh:0,nonzeroBelowHigh:0};
let sample,below;
for(const c of cases){
 const a=test(1009,c),b=test(1013,c);
 assert(a.rank===b.rank,{a,b});
 counts.entries+=2*a.entries;
 if(a.exactHigh){counts.exactHigh+=2;if(a.C>0&&a.C<Math.floor((a.q+1)/2)){counts.narrowExact+=2;sample??=a;}}
 if(!a.exactHigh){counts.exactBelowHigh+=2;if(a.rank>a.old){counts.nonzeroBelowHigh+=2;below??=a;}}
}
console.log(JSON.stringify({counts,sample,below}));
