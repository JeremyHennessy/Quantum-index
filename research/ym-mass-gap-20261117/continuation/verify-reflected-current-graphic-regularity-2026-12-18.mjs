// Exact finite algebra checks only; no Wilson simulation.
let checks=0;const ok=x=>{if(!x)throw Error("bad assertion");checks++;};
for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let i=0;i<=10;i++){
 const e=a*i+b*(10-i),probs=[i,10-i],z=[a,b];let d=0;
 for(let j=0;j<2;j++)for(let k=0;k<2;k++)d+=z[j]*z[k]*probs[j]*probs[k];
 ok(d===e*e&&d>=0);
}
for(let q=1n;q<=30n;q++)for(let p=0n;p<=50n;p++){
 // Common positive denominator for 8/(4+x²)-1/2/(1+x²).
 const b=q*q,a=p*p;ok(16n*(b+a)-(4n*b+a)>0n);
}
const spoke=[];for(let a=0;a<2;a++)for(let b=2;b<6;b++)spoke.push([a,b]);
const more=[...spoke,[2,3],[2,4]],graphs=[spoke,more,[...more,[0,1]]];
for(const [k,E] of graphs.entries()){
 let first=Infinity;
 for(let bits=1;bits<(1<<E.length);bits++){
   const sub=E.filter((_,i)=>bits&(1<<i)), p=[0,1,2,3,4,5];
   function find(i){while(p[i]!==i)i=p[i];return i;}
   let rank=0;for(const [i,j] of sub){const a=find(i),b=find(j);if(a!==b){p[a]=b;rank++;}}
   // Independent exact GF(2) incidence-rank check.
   let basis=Array(6).fill(0),r=0;for(const [i,j] of sub){let v=(1<<i)|(1<<j);
    for(let b=5;b>=0;b--)if(v&(1<<b)){if(basis[b])v^=basis[b];else{basis[b]=v;r++;break;}}
   }
   ok(rank===r);if(rank!==sub.length)first=Math.min(first,sub.length);
 }
 ok(first===(k===0?4:3));
}
console.log(checks+" exact assertions");
