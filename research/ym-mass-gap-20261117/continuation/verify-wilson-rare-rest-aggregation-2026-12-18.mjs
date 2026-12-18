// Node, deterministic finite identities; proofs are in the companion report.
const assert=(a,m)=>{if(!a)throw Error(m);checked++};let checked=0;
const H=x=>x===0?0:x*(Math.sin(x/20)/(x/20))**10;
for(let beta of [.03,.1,1,2,10,35])for(let h=1;h<=31;h++)for(let f=1;f<=23;f++){
 const en=[0,h/39,(h+f)/39],w=en.map(x=>Math.exp(-beta*x)),z=w.reduce((a,b)=>a+b);
 // Rank-one non-diagonal projection and an uncut matrix.
 const v=[1/3,2/3,2/3],Y=[[1,2,3],[2,-1,1],[3,1,0]];
 let d=0,e=0,u=0,n=0,p=0,fw=0,sh=0;
 for(let i=0;i<3;i++){
  p+=w[i]*v[i]**2/z;
  for(let j=i+1;j<3;j++){
   const A=v[i]*v[j],B=Y[i][j],om=en[j]-en[i],gain=-Math.expm1(-beta*om),x=w[i]*gain*H(om)/z;
   d+=x*A*A;e+=x*B*B;u+=x*(A+B)**2;n+=x*A*B;
   if(om>=1/3&&om<=2/3){fw+=w[i]*A*A/z;sh+=w[i]*gain*A*A/z;}
  }
 }
 assert(d<=p+1e-14,'diagonal rare probability');
 assert(Math.abs(n)<=Math.sqrt(e*d)+1e-13,'signed mixed Gram');
 assert(Math.abs(Math.sqrt(u)-Math.sqrt(e))<=Math.sqrt(d)+1e-13,'unchanged-measure comparison');
 assert(fw*(-Math.expm1(-beta/3))<=sh+1e-13,'forward conversion at nonzero shell');
}
// Volume-normalized translation sum: exact cubic shell multiplicities and
// torus wraps, with finite-lattice distances chosen in the minimum image.
for(let l=4;l<=27;l++)for(let R=0;R<=l+1;R++){
 const cnt=Array(l+1).fill(0);
 for(let x=0;x<l;x++)for(let y=0;y<l;y++)for(let z=0;z<l;z++)cnt[Math.max(Math.min(x,l-x),Math.min(y,l-y),Math.min(z,l-z))]++;
 const actual=cnt.slice(0,R+1).reduce((a,b)=>a+b);
 assert(actual===Math.min(l,2*R+1)**3,'near-volume count');
 for(let d=1;d<cnt.length;d++)assert(cnt[d]<=24*d*d+2,'surface control');
}
for(let k=1;k<150;k++) for(let eta of [.01,.1,.3,1]){
 const s=k/10,R=Math.ceil(12*(1+1/eta+s)),mu=.5,clock=1/eta;
 // Sum (24d²+2) exp(-mu d) over all d>R via exact geometric formulas.
 const x=Math.exp(-mu),u=R+1;
 const sum=Math.exp(-mu*u)*(24*(u*u/(1-x)+2*u*x/(1-x)**2+x*(1+x)/(1-x)**3)+2/(1-x));
 assert(Math.exp(clock)*sum/eta<=Math.exp(-s)*(1+R)**3,'rarefied tail allocation');
}
console.log(checked);
