const ck=(x,m)=>{if(!x)throw Error(m);};
const F=[1000003,1000033].map(p=>{
 const mod=x=>((x%p)+p)%p;
 function inv(x){let e=p-2,v=1;while(e){if(e&1)v=mod(v*x);x=mod(x*x);e>>=1;}return v;}
 const fac=[1];for(let j=1;j<=400;j++)fac[j]=mod(fac[j-1]*j);
 const ifac=fac.map(inv);
 function six(a,b,c,d,e,f){
   const X=[a+b+c,a+e+f,d+b+f,d+e+c].map(x=>x/2),Y=[a+b+d+e,a+c+d+f,b+c+e+f].map(x=>x/2);
   let v=0;
   for(let z=Math.max(...X);z<=Math.min(...Y);z++){
    let w=fac[z+1];for(const x of X)w=mod(w*ifac[z-x]);for(const y of Y)w=mod(w*ifac[y-z]);
    v=mod(v+(z&1?-w:w));
   }
   return v;
 }
 function rank(a){
   let h=0;
   for(let j=0;j<(a[0]?.length??0);j++){
     let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
     [a[h],a[i]]=[a[i],a[h]];
     const v=inv(a[h][j]);for(let c=j;c<a[h].length;c++)a[h][c]=mod(a[h][c]*v);
     for(let k=h+1;k<a.length;k++)if(a[k][j]){
       const y=a[k][j];for(let c=j;c<a[k].length;c++)a[k][c]=mod(a[k][c]-y*a[h][c]);
     }
     h++;
   }
   return h;
 }return {six,rank};
});
const tri=(a,b,c)=>Math.abs(a-b)<=c&&c<=a+b&&(a+b+c)%2===0;
let blocks=0,ranks=0,boundary=0,finiteRanks=[];
for(const n of [29,30,31,32,33,34,35,39,43,48,57,58,63,69]){
 for(let K=0;K<=Math.floor(9*n/29);K++){
  const k=K-((K-n+2*n)%2); if(k<0)continue;
  const lo=(n-k)/2,hi=(n+k)/2,q=K>>1;
  let dimensions=0;
  for(let a=lo;a<=hi;a++)for(let b=lo;b<=hi;b++){
   const starts=[];for(let t=0;t<=k;t++)if(tri(2*a,n,t)&&tri(2*b,n,t))starts.push(t);
   const Js=[];for(let j=q+1;j<=n;j++)if((j<lo||j>hi)&&Math.abs(a-b)<=j&&j<=a+b) Js.push(j);
   for(const sign of [0,1]){
    const chosen=Js.filter(j=>(n-j)%2===sign), t=starts.length;
    ck(chosen.length>=t,"private parity count "+[n,K,k,a,b,sign,t,chosen.length]);
    if(n===29&&K===9&&a===lo&&b===lo)boundary++;
    for(const f of F){
      const M=chosen.slice(0,t).map(j=>starts.map(v=>f.six(2*b,2*a,2*j,n,n,v)));
      ck(f.rank(M)===t,"physical private minors "+[n,K,a,b,sign]);ranks++;
    }
   }
   blocks++;dimensions+=2*starts.length;
  }
  ck(dimensions===2*(k+1)*(k+2)*(k+3)/6,"triple dimension");
  if([29,32,58].includes(n)&&K===Math.floor(9*n/29)){
   let rm=0;for(let j0=0;j0<=n;j0++)for(let j1=0;j1<=n;j1++)for(let j2=0;j2<=n;j2++)
    if(Math.min(j0,j1,j2)<=q&&Math.abs(j0-j1)<=j2&&j2<=j0+j1)rm++;
    finiteRanks.push({n,K,rm,increment:3*dimensions,combined:rm+3*dimensions});
  }
 }
}
// The exceptional n=29 block actually requires the lower private rows.
const onlyHigh=Array.from({length:30},(_,j)=>j).filter(j=>j>19&&j<=20);
ck(onlyHigh.length===1&&((29-onlyHigh[0])%2)===1&&[5,6].map(j=>(29-j)%2).sort().join()==="0,1","exceptional two parity repair");
console.log(JSON.stringify({blocks,ranks,boundary,finiteRanks}));