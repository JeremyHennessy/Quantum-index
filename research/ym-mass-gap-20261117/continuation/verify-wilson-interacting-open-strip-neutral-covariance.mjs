import assert from 'node:assert/strict';
let exact=0,numeric=0;
const eq=(a,b)=>{assert.equal(a,b);exact++};
const chk=x=>{assert.ok(x);numeric++};
const v=c=>Math.sqrt(c/(c+4));
const r=c=>2/(c+2+Math.sqrt(c*(c+4)));
for(let m=2;m<=40;m++){
 const B=Array.from({length:m},(_,i)=>new Map([['b'+i,1],['v'+(i+1),1],['t'+i,-1],['v'+i,-1]]));
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  eq([...B[i]].reduce((a,[k,s])=>a+s*(B[j].get(k)||0),0),i===j?4:Math.abs(i-j)===1?-1:0);
  const d=Math.abs(i-j);
  for(let n=0;n<=20;n++){
   let M=0;
   for(let k=1;k<=m;k++){const th=k*Math.PI/(m+1),c=4-2*Math.cos(th);M+=Math.sin((i+1)*th)*Math.sin((j+1)*th)*v(c)*r(c)**n;}
   M*=2/(m+1);
   chk(Math.abs(M)<=3*(2/3)**(n+d)+3e-15);
   if(n===0&&d>=1&&d<=10)chk(-M>=2/8**(d+1)-2e-15);
  }
 }
}
const obs=3/8*(v(3)*r(3)-v(5)*r(5))**2;
chk(Math.abs(obs-0.000291657)<5e-10);
console.log(exact+' exact incidence checks; '+numeric+' numerical covariance probes; two-square n=1: '+obs);
