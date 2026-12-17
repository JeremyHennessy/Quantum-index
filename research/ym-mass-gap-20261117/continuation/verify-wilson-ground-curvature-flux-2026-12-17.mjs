import assert from 'node:assert/strict';
let links=0,plaquettes=0;
for(let a=4;a<=12;a++)for(let b=4;b<=12;b+=2)for(let c=4;c<=10;c++){
 const L=[a,b,c],V=a*b*c,inc=(x,k)=>x.map((t,i)=>i===k?(t+1)%L[i]:t);
 const z=(x,k)=>k===0&&x[1]%2?-1:1;
 let W=0;
 for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let k=0;k<c;k++){
  const x=[i,j,k];
  for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){
   const p=z(x,u)*z(inc(x,u),v)*z(inc(x,v),u)*z(x,v);
   assert.equal(p,u===0&&v===1?-1:1);W+=1-p;plaquettes++;
  }
 }
 assert.equal(W,2*V);links+=3*V;
}
const diagI=[1,-1,-1],diagJ=[-1,1,-1];
for(let i=0;i<3;i++)assert(diagI[i]===-1||diagJ[i]===-1);
for(let k=2;k<80;k++)for(let B=0;B<=k;B++){
 const trace=18-8*k*k+4*k*B;
 assert(trace<=18-4*k*k);
 assert(trace-18<=-4*k*k);
}
console.log({plaquettes,links,curvature_budget_checks:2*Array.from({length:78},(_,i)=>i+3).reduce((a,b)=>a+b,0)});
