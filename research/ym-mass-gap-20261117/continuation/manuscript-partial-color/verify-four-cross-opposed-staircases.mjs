// Direct rank in the ORIGINAL x,y chart, not the Laurent coordinates or their staircase.
// Tested in two prime fields; analytic proof in the companion handles characteristic zero.
const cases=[];
for(let n=29;n<=62;n++)for(let K=0;K<=Math.floor(9*n/29)||n-3*K>=4;K++){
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
 let rk=0,rank3=0,rank2=0;
 for(let source=0;source<4;source++){
  for(let a=0;a<=q;a++)for(let b=0;b<=q;b++){
   const vec=new Int32Array(rows);
   for(let r=a;r<=R;r++)for(let t=b;t<=q;t++){
    const u=r-a,v=t-b,deg=(source===1||source===3)?d-a-b:m;
    vec[t*W+r]=mod((u&1?-1:1)*choose(deg,u)*choose(source===2?d-a-b:source===3?m:deg-u,v));
   }
   for(let i=0;i<rows;i++){
    if(!vec[i])continue;if(!piv[i]){const iv=pow(vec[i],P-2);for(let j=i;j<rows;j++)vec[j]=vec[j]*iv%P;piv[i]=vec;rk++;break;}
    const z=vec[i];for(let j=i;j<rows;j++)vec[j]=mod(vec[j]-z*piv[i][j]);
   }
  }
  if(source===1){
   let oldBound=(q+1)**2;
   for(let b=0;b<=q;b++)oldBound+=Math.min(q+1,R-q,J-q+b);
   assert(rk===oldBound,{n,K,J,rk,oldBound});rank2=rk;
  }
  if(source===2)rank3=rk;
 }
 const old=(q+1)**2+Array.from({length:q+1},(_,b)=>Math.min(q+1,R-q,J-q+b)).reduce((x,y)=>x+y,0);
 const test=Array.from({length:q+1},(_,b)=>Math.min(Math.floor((b+1)/2),Math.max(0,J-2*q+b-1),C)).reduce((x,y)=>x+y,0);
 const fourth=Array.from({length:q+1},(_,b)=>Math.min(2*Math.floor((b+1)/2),Math.max(0,J-2*q+b-1),C)).reduce((x,y)=>x+y,0);
 assert(rank2===old&&rank3-old===test&&rk-old===fourth,{n,K,J,rk,old,rank2,rank3,test,fourth});
 const capacity=rows-Array.from({length:q+1},(_,b)=>Math.max(0,R-J-b)).reduce((x,y)=>x+y,0);
 assert(rk<=capacity,{n,K,J,rk,capacity});
 return {n,K,J,R,q,C,old,rank3,rank4:rk,fourthIncrement:fourth-test,entries:rows*4*(q+1)**2};
}
let counts={cases:cases.length,entries:0,fourthGain:0,lowRegimeCases:0,lowRegimeGain:0,highRegimeGain:0,strictInNarrow:0,finiteSumCases:0,gradeChecks:0};
let wide,below,narrow;
for(const c of [...cases,{n:40,K:10,J:22,q:5,R:14,C:3},{n:40,K:10,J:12,q:5,R:14,C:3}]){
 const a=test(1009,c),b=test(1013,c);
 assert(a.rank4===b.rank4&&a.rank3===b.rank3,{a,b});
 counts.entries+=2*a.entries;
 if(a.J<=2*a.q+1){counts.lowRegimeCases++;if(a.fourthIncrement>0){counts.lowRegimeGain++;below??=a;}}
 else if(a.fourthIncrement>0){counts.highRegimeGain++;wide??=a;}
 if(a.fourthIncrement>0){counts.fourthGain++; if(a.C<2*Math.floor((a.q+1)/2)){counts.strictInNarrow++;narrow??=a;}}
}
function sums(n,K) {
 const q=K>>1,k=K-((K-n)&1),R=(n-k)/2-1,C=Math.max(0,R-2*q-1);
 const f=(b,J,multiplicity)=>Math.min(multiplicity*Math.floor((b+1)/2),Math.max(0,J-2*q+b-1),C);
 let full3=0,full4=0,b3=0,b4=0;
 for(let b=0;b<=q;b++){
  for(let J=q+1;J<=n-q-1;J++){full3+=f(b,J,1);full4+=f(b,J,2);counts.gradeChecks++;}
  const u=Math.floor((b+1)/2),t3=Math.min(u,C),t4=Math.min(2*u,C),cap=n-3*q+b-2;
  b3+=t3*cap-t3*(t3-1)/2;b4+=t4*cap-t4*(t4-1)/2;
 }
 assert(full3===b3 && full4===b4,{n,K,full3,b3,full4,b4});
 counts.finiteSumCases++;return {n,K,thirdGain:2*full3,jointTwoStairGain:2*full4,fourthGain:2*(full4-full3)};
}
for(let n=29;n<=100;n++)for(let K=0;K<=Math.max(Math.floor(9*n/29),Math.floor((n-4)/3));K++)sums(n,K);
const summary={counts,wide,below,narrow,samples:[sums(29,9),sums(40,10),sums(48,12),sums(80,20),sums(100,25)]};
if(typeof console!=="undefined") console.log(JSON.stringify(summary));
