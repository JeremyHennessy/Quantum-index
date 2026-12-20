// Exact signed-cost and dependent-color-moment checks. node <this file>
let n=0;function ok(x){if(!x)throw Error('check '+n);n++}
const f=z=>Math.abs(z)-z;
for(let x=-20;x<=20;x++)for(let y=-20;y<=20;y++)for(let h=Math.abs(x-y);h<=40;h++){
 const d=f(y)-f(x);
 ok(Math.abs(d)<=2*h*(x<=h?1:0));
 if(x>=0&&y<0)ok(d<=2*h);
 if(x<0&&y>=0)ok(-d<=2*h);
}
// Four arbitrary, generally dependent binary coordinates on a finite weighted
// law, two colors, exact exponential factors 2,3,4,5. Cross-multiply.
const z=[2n,3n,4n,5n];let seed=92837;
for(let it=0;it<1200;it++){
 const weights=Array.from({length:16},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(1+(seed%17))});
 const sum=w=>w.reduce((a,b)=>a+b,0n), den=sum(weights);
 const moment=(mask,p)=>sum(weights.map((w,i)=>w*z.reduce((v,a,j)=>((mask&i)&(1<<j))?v*a**BigInt(p):v,1n)));
 for(const mask of [3,5,6]){
  const other=15^mask;const full=moment(15,1),col1=moment(mask,2),col2=moment(other,2);ok(full**2n<=col1*col2);
  for(const m of [mask,other]){
   const ids=[0,1,2,3].filter(j=>(m>>j)&1);
   const occ=k=>sum(weights.filter((_,i)=>(i&k)===k));
   // Integer numerator q/den dominating singleton and joint through u=q/den.
   let q=0n;while(q*den<occ(1<<ids[0])*den||q*den<occ(1<<ids[1])*den||q*q<occ(m)*den)q++;
   const rhs=ids.reduce((v,j)=>v*(den+q*(z[j]**2n-1n)),1n);
   ok(moment(m,2)*den<=rhs);
  }
 }
}
console.log(n+' exact checks');
