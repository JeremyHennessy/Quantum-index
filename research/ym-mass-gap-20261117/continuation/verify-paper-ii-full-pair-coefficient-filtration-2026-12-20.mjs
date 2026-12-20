let count=0;
const check=(v,m)=>{if(!v)throw Error(m);count++};
const val=(x,p)=>{let v=0;for(;x!==0n&&x%p===0n;x/=p)v++;return x===0n?Infinity:v};
const choose=(n,k)=>{let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b};
const edges=Array.from({length:6},(_,i)=>Array.from({length:5-i},(_,j)=>[i,i+j+1])).flat();
for(const p of [2,3,5,7,11,13,17,19,23,29,31,37,41,43]){
 for(let m=p,j=1;m<=256;m*=p,j++){
  if(m<7)continue;
  const r=Math.floor(m/7),n=m+r,M=m/p,u=(Math.floor(r/M)+1)*M,t=r+1,k=[u,n-u,t,m-1-t,t+r+1,m-1-t+r+1];
  check(n-Math.floor(n/8)===m,"cutoff");
  check(k.every(x=>x>r&&x<m)&&k.reduce((a,b)=>a+b,0)===3*n,"balanced");
  const P=BigInt(p),q=m-1,c=Array.from({length:m+1},(_,l)=>val(choose(m,l),P));
  for(let l=0;l<=m;l++)check(c[l]===(l===0||l===m?0:j-val(BigInt(l),P)),"binomial");
  for(const [i,h] of edges){
   const lo=Math.max(0,k[i]-r,m-k[h]),hi=Math.min(m,k[i],m+r-k[h]);
   for(let l=0;l<=m;l++)check((l>=lo&&l<=hi)===(k[i]-l>=0&&k[i]-l<=r&&k[h]-m+l>=0&&k[h]-m+l<=r),"interval");
   check(Array.from({length:Math.max(0,hi-lo+1)},(_,i)=>c[lo+i]).every(v=>v>=1),"whole image");
  }
  check(val(choose(n,u)*choose(q,t)**2n,P)===1,"F exact order");
  check(val(choose(q,u)*choose(q,t)**2n,P)===0,"G ambient unit");
  for(const [mode,cross] of [["F",[[2,4],[3,5]]],["G",[[1,2],[0,4],[3,5]]]]){
   const cases=[];
   for(let a=0;a<=t;a++)for(let b=0;b<=t;b++)for(let c0=0;c0<=(mode==="G"?t:0);c0++){
    const take=[a,b,c0],loads=[0,0,0,0,0,0];cross.forEach(([i,j],l)=>{loads[i]+=take[l];loads[j]+=t-take[l];});
    const local=k.map((x,i)=>x-loads[i]),caps=[mode==="G"?q:n,q,q];
    if(caps.every((cap,j)=>local[2*j]>=0&&local[2*j+1]>=0&&local[2*j]+local[2*j+1]===cap))cases.push(local);
   }
   check(cases.length===1,"unique orientation");
   check(cases[0][0]===u&&cases[0][2]===t&&cases[0][4]===t,"literal selection");
  }
 }
}
console.log(count+" exact checks");