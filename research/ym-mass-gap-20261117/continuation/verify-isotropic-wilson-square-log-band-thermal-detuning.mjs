import assert from "node:assert/strict";
let checks=0;
function ok(x){checks++;assert.ok(x);}
for(let k=3;k<=16;k++){
 // Common denominator; the nominal geometric eigenvalues are 4^(-i).
 const scale=4n**BigInt(3*k+12), err=scale/(4n**BigInt(2*k));
 const cut=scale/(4n**BigInt(k));
 for(let seed=0;seed<12;seed++){
   const xx=Array.from({length:k+13},(_,i)=>{
     if(i===0)return scale;
     const eps=err*BigInt(((29*i+7*seed)%17)-8)/8n;
     const v=scale/(4n**BigInt(i))+eps;
     return v>0n?v:1n;
   }).sort((x,y)=>x===y?0:x>y?-1:1);
   const C=3n*cut;
   for(let i=0;i<=k;i++)for(let j=i+1;j<xx.length;j++)ok(xx[i]>2n*xx[j] || j>k);
   for(let N=4;N<=12;N+=2){
     let M=0n,B=0n;
     for(let i=0;i<xx.length;i++)for(let j=0;j<xx.length;j++){
       const li=xx[i],lj=xx[j],v=BigInt((13*(i+j)+17*i*j+9*seed)%31-15);
       B+=(li*li+lj*lj)*v*v;
       if(li===lj || li>2n*lj || lj>2n*li)continue;
       ok(i>k||j>k);
       ok(li<=C&&lj<=C);
       M+=(li*lj)**BigInt(N/2)*v*v;
     }
     ok(2n*M<=C**BigInt(N-2)*B);
   }
 }
}
console.log(JSON.stringify({checks}));
