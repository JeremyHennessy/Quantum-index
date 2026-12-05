// Numerical checks of weak-pulse label scaling and conditional-mean Taylor bounds.
const yes=(v,m)=>{if(!v)throw Error(m);};
const coeff=(g,J)=>{const m=8192,t=new Array(J+1).fill(0);
 for(let k=0;k<=m;k++){const th=Math.PI*k/m,w=(k===0||k===m?1:k%2?4:2)*Math.exp(g*(Math.cos(th)-1));for(let j=0;j<=J;j++)t[j]+=w*Math.cos((j+1)*th);}
 return t.map(x=>x/t[0]);
};
let angles=0,labelCases=0,laplace=0;
const variance=[];
for(const g of [8,32,128,512,2048]){
 const J=Math.ceil(8*Math.sqrt(g)),r=coeff(g,J),R=coeff(g*g,J);
 const w=r.map((v,n)=>(n+1)**2*v*v*R[n]**2);
 const Z=w.reduce((s,x)=>s+x,0);
 const mom=p=>w.reduce((s,x,n)=>s+x*(n*(n+2)/(3*g))**p,0)/Z;
 const v=mom(2)-mom(1)**2;
 yes(Math.abs(v-1/6)<.3/g,"Maxwell-type label variance scaling");
 for(let j=0;j<=Math.sqrt(g)*2;j++){
   yes(Math.abs(r[j]-Math.exp(-j*(j+2)/(2*g)))<2/g,"Bessel label scaled convergence");laplace++;
 }
 let tail=0;
 for(let n=0;n<=J;n++)if(w[n]>1e-19){
   yes(Math.abs(r[n])<=2*Math.exp(-.15*Math.min(n*n/g,n)),"uniform label tail");labelCases++;
 }
 variance.push([g,v]);
}
for(const b of [1,5,25,125])for(let n=0;n<=80;n++)for(let j=0;j<=100;j++){
 const t=Math.PI*j/100,x=b*(1-Math.cos(t)),a=n*(n+2)/3;
 let f=0;for(let m=-n;m<=n;m+=2)f+=Math.cos(m*t)/(n+1);
 yes(Math.abs(f-1)<=2*(n+1)**2*x/b+2e-12,"first Taylor");
 yes(Math.abs(f-1+a*x/b)<=2*(n+1)**4*(x/b)**2+2e-12,"second Taylor");angles+=2;
}
console.log(JSON.stringify({angles,labelCases,laplace,variance}));