import assert from 'node:assert/strict';
const bin=(n,k)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;};
const cat=n=>bin(2*n,n)/BigInt(n+1);
const times=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const char=[[1n],[0n,1n]];
for(let n=2;n<=16;n++){let p=[0n,...char[n-1]];for(let i=0;i<char[n-2].length;i++)p[i]-=char[n-2][i];char.push(p);}
const haar=p=>p.reduce((s,v,i)=>s+(i%2?0n:v*cat(i/2)),0n);
function fusion(labels){let m=[1n];for(const b of labels){const next=Array(m.length+b).fill(0n);for(let a=0;a<m.length;a++)for(let k=Math.abs(a-b);k<=a+b;k+=2)next[k]+=m[a];m=next;}return m[0];}
let catalans=0,endpoint=0,pointwise=0;
for(let k=2;k<=100;k+=2){assert.equal(fusion(Array(k).fill(1)),cat(k/2));catalans++;}
for(let k=2;k<=5;k++){
 for(let tuple=0;tuple<6**k;tuple++){
   let j=tuple;const ns=[];for(let i=0;i<k;i++){ns.push(j%6+1);j=Math.floor(j/6);}
   assert.equal(haar(ns.map(n=>char[n]).reduce(times)),fusion(ns));
   endpoint++;
 }
}
// Homogenized exact normalized character versus (1+x^2)/2 at rational x=cos(theta).
const abs=x=>x<0n?-x:x;
for(let q=2n;q<=80n;q++)for(let p=-q;p<=q;p++){
 let prev=1n,cur=2n*p;
 for(let n=1;n<=100;n++){
   assert(2n*abs(cur)*q*q<=BigInt(n+1)*q**BigInt(n)*(q*q+p*p));
   const next=2n*p*cur-q*q*prev;prev=cur;cur=next;pointwise++;
 }
}
console.log(JSON.stringify({catalans,endpoint,pointwise}));
