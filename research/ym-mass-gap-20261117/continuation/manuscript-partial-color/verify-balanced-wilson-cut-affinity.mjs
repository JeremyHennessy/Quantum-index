// Exact integer heat powers, and independent endpoint-law controls.
function verify(){
 const need=(b,m)=>{if(!b)throw Error(m)};
 const I=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
 const mat=a=>a.map(row=>row.map(BigInt));
 const tr=a=>a.reduce((s,row,i)=>s+row[i],0n);
 const T=a=>a[0].map((_,i)=>a.map(r=>r[i]));
 const mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>s+v*b[k][j],0n)));
 const power=(a,k)=>{let r=mat(I(a.length));for(let i=0;i<k;i++)r=mul(r,a);return r};
 const sub=(a,b)=>a.map((r,i)=>r.map((x,j)=>x-b[i][j]));
 const same=(a,b)=>a.every((r,i)=>r.every((x,j)=>x===b[i][j]));
 let trials=0,noncommuting=0,signedKernels=0,exactAffinityEqualities=0,weighted=0;
 for(let t=0;t<60;t++){
  const n=3+(t%2), X=mat(Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>
    i===j?7+(t+i)%4:((31*(t+1)+11*i+17*j+7*i*j+t*t*(i+1))%9)-4)));
  let Y=X.map((r,i)=>i===t%n?r.map(()=>0n):r);
  const B=mul(T(X),X),C=mul(T(Y),Y),D=sub(B,C);
  if(!same(mul(B,C),mul(C,B)))noncommuting++;
  for(const h of [1,2,3,4]){
   const N=2*h,ZB=tr(power(B,N)),ZC=tr(power(C,N));
   const deficit=ZB-ZC,cost=BigInt(N)*tr(mul(D,power(B,N-1)));
   need(deficit>=0n&&deficit<=cost,"convex period loss");
   const m=power(B,h),q=power(C,h);
   const affinity=tr(mul(m,q));
   need(affinity>=ZC&&affinity**2n<=ZB*ZC,"exact canonical amplitude overlap");
   if(affinity===ZC)exactAffinityEqualities++;
   if(q.flat().some(x=>x<0n))signedKernels++;
   let wa=0,wb=0,sa=0,sb=0,ha=0,sum=0;
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const a=Number(m[i][j])/Math.sqrt(Number(ZB)),b=Number(q[i][j])/Math.sqrt(Number(ZC));
    const w=(i-j)*Math.pow(i+j+1,2)-1;
    wa+=w*a*a;wb+=w*b*b;sa+=w*w*a*a;sb+=w*w*b*b;
    ha+=(Math.abs(a)-Math.abs(b))**2;sum+=(a-b)**2;
   }
   need(ha<=sum+1e-12&&sum<=2*(1-Math.sqrt(Number(ZC)/Number(ZB)))+1e-12,"two-cut Hellinger bound");
   need(Math.abs(wa-wb)<=Math.sqrt(sum)*(Math.sqrt(sa)+Math.sqrt(sb))+1e-10,"signed weighted estimate");
   trials++;weighted++;
  }
 }
 const R=mat([[3,0,1],[0,2,0],[1,0,2]]),Q=mat([[1,0,0],[0,1,0],[0,0,0]]);
 need(!same(power(mul(mul(Q,R),Q),2),mul(mul(Q,power(R,2)),Q)),"postselection differs");
 const X=mat([[4,0,0],[0,3,0],[0,0,2]]),Y=mat([[4,0,0],[0,3,0],[0,0,0]]);
 for(let h=1;h<=9;h++)need(tr(mul(power(X,h),power(Y,h)))===tr(power(Y,2*h)),"commuting sharp support");
 const sqRatios=[];
 for(const N of [8,32,128,512]){
  const alpha=1/N**2,r=.5,s=Math.sin(alpha),c=Math.cos(alpha),zr=1+r**N;
  const p=(s*s+r**N*c*c)/zr,z=Math.exp(N*Math.log1p(-(1-r)*s*s))/zr;
  const observed=2*Math.sqrt(r)*s*c/(c*c+r*s*s);
  sqRatios.push({N,z,p,observed,budget:N*p,linearRatio:observed/(N*p)});
 }
 need(sqRatios[3].linearRatio>700,"no linear rarity bound");
 // Three states ensure C remains nonzero after deleting an aligned eigenspace.
 need(tr(power(Y,4))>0n,"nonempty aligned compression");
 return {trials,noncommutingFamilies:noncommuting,signedKernels,exactAffinityEqualities,weighted,sqRatios};
}
const result=verify();
if(typeof console==="object")console.log(JSON.stringify(result));
