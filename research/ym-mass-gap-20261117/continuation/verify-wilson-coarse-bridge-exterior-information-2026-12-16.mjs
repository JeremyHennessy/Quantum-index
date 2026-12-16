import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++};
const range=n=>Array.from({length:n},(_,i)=>i);
function analyze(cells){
 let local=0,full=0,cmi=0,Hp=0,m4=0,momentH=0;
 for(const cell of cells){
  const n=cell.length,d=cell[0].length;
  const vals=range(d).map(i=>i-(d-1)/2);
  const total=cell.flat().reduce((a,b)=>a+b,0);
  const P=range(d).map(i=>cell.reduce((s,x)=>s+x[i],0)/total);
  const zMean=P.reduce((v,p,i)=>v+p*vals[i],0);
  for(const row of cell){
   const w=row.reduce((a,b)=>a+b,0);
   if(!w)continue;
   const T=row.map(x=>x/w),m=T.reduce((v,p,i)=>v+p*vals[i],0);
   const D=T.reduce((v,p,i)=>v+(p?p*Math.log(p/P[i]):0),0);
   const H=T.reduce((v,p,i)=>v+(Math.sqrt(p)-Math.sqrt(P[i]))**2,0);
   const V=vals.reduce((v,x,i)=>v+x*x*(T[i]+P[i]),0),weights=range(d).filter(i=>P[i]>0);
   local+=w*zMean*zMean;full+=w*m*m;cmi+=w*D;Hp+=w*H;
   m4+=T.reduce((a,v,i)=>a+v*vals[i]**4,0)*w;
   momentH+=2*w*H*V;
   ok((m-zMean)**2<=2*H*V+1e-10);
   ok((m-zMean)**2<=2*(vals[weights.at(-1)]-vals[weights[0]])**2/4*D+1e-10);
   ok(H<=D+1e-12);
  }
 }
 ok(full>=local-1e-12);
 ok(full-local<=momentH+1e-10);
 ok(full-local<=4*Math.sqrt(2*m4*cmi)+1e-10);
 ok(Hp<=cmi+1e-10);
}
for(let j=1;j<=90;j++){
 const weights=range(3).map(z=>range(5).map(w=>range(6).map(x=>((z+1)*(w+3)*(x+1)*j+19*x+5*w+z)%43)));
 const n=weights.flat(2).reduce((a,b)=>a+b,0);
 analyze(weights.map(z=>z.map(w=>w.map(x=>x/n))));
}
const KL=(3/4)*Math.log(3/2)+(1/4)*Math.log(1/2);
for(let j=1;j<=90;j++){
 const p=2**(-j),g=p**(-1/4);
 const delta=p*g*g/4,I=p*KL;
 ok(Math.abs(p*g**4-1)<1e-12);
 ok(Math.abs(delta/(p*g*g)-1/4)<1e-12);
 ok(Math.abs(delta/Math.sqrt(I)-1/(4*Math.sqrt(KL)))<1e-11);
}
console.log(JSON.stringify({checks}));