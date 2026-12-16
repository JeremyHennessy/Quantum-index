function test(){
let n=0;const ck=b=>{if(!b)throw Error("check "+n);n++};
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0)));
const com=(a,b)=>{let c=mul(a,b),d=mul(b,a);return c.map((r,i)=>r.map((x,j)=>x-d[i][j]));};
const k=[0,1,1,2,2,2,3,4];
for(let t=1;t<=160;t++){
 const make=(s)=>k.map((x,i)=>k.map((y,j)=>x===y?(Math.min(i,j)*7+Math.max(i,j)*11+s*t)%21-10:0));
 const D=make(2),J=make(3),O=com(J,com(D,J));
 ck(O[0].every(x=>x===0) && O.every(r=>r[0]===0));
 ck(O.every((r,i)=>r.every((x,j)=>k[i]===k[j]||x===0)));
 const R=k.map((_,i)=>k.map((_,j)=>(Math.min(i,j)*5+Math.max(i,j)*3+t)%13-6));
 ck(com(J,com(R,J))[0][0]===0);
 for(let i=0;i<k.length;i++)for(let j=0;j<k.length;j++){
  const x=+(k[i]>0||k[j]>0);
  ck(x<=k[i]+k[j]);
 }
}
for(let a=100;a<=200;a++){
 // eta = g^(a/100); cold target C g^(5+eta exponent).
 for(let exponent of [1700-5*a,500+a,1500-3*a,1500-a,1000-a,1100-a])
  ck(exponent>=500+a);
}
return n;}
console.log(test()+" exact fixture checks passed");
