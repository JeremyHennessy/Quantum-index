let count=0;
for(let n=29;n<=130;n++) for(let K=0;K<=Math.floor(9*n/29);K++){
 let k=K-((K-n)&1);
 if(k<0)continue;
 let q=K>>1,L=(n-k)/2,U=(n+k)/2;
 for(let u=0;u<=k;u++)for(let v=0;v<=k;v++){
  let t=1+Math.min(u,k-u,v,k-v),s=[0,0];
  for(let j=Math.abs(u-v);j<=Math.min(n,n-k+u+v);j++)
   if(j>q&&(j<L||j>U))s[(n-j)&1]++;
  if(Math.min(...s)<t)throw Error("private parity");
  count++;
 }
}
if(count!==759465)throw Error("count");
console.log(count);
