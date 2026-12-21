import assert from "node:assert/strict";
const sum=xs=>xs.reduce((x,y)=>x+y,0n);
const nn=(v)=>sum(v.map(x=>x*x)), dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
const plus=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]);
const rows=(N,f)=>Array.from({length:N},(_,i)=>f(i));
let count=0;
const check=i=>{assert.ok(i);count++};
for(let bins=2;bins<=20;bins++)for(let p=1;p<=9;p++){
 const dim=2*bins,den=32n;
 const A=rows(dim,i=>rows(dim,j=>BigInt((i*7+j*11+p)%13-6)));
 const apply=x=>A.map(r=>dot(r,x));
 const F=rows(dim,j=>rows(dim,i=>j===i?den:0n));
 const E=rows(dim,j=>rows(dim,i=>BigInt(((i*3+j*5+p)%9===0)?((i+j)%5)-2:0)));
 const L=F.map((f,j)=>plus(f,E[j]));
 const weight=rows(dim,j=>BigInt((j*7+p)%21+1));
 const NOp=sum(A.map(nn)), eps2=rows(bins,i=>nn(E[2*i])+nn(E[2*i+1]));
 const lenL=rows(bins,i=>nn(L[2*i])+nn(L[2*i+1]));
 let input=0n, output=0n, exact=0n, h1=0n,h2=0n,cells=0;
 for(let j=0;j<dim;j++){
  const b=Math.floor(j/2), candidates=rows(4,w=>2*b+w).filter(i=>i<dim), w=weight[j];
  const x=apply(F[j]), y=apply(E[j]);
  const pL=lenL[b]+(lenL[b+1]??0n), pE=eps2[b]+(eps2[b+1]??0n);
  input+=w*pL*nn(y);output+=w*pE*nn(x);
  for(const i of candidates){
   const a=dot(L[i],y),d=dot(E[i],x),e=dot(L[i],apply(L[j]))-dot(F[i],x);
   check(a+d===e);cells++;
   h1+=w*a*a;h2+=w*d*d;exact+=w*e*e;
  }
  check(nn(y)<=NOp*nn(E[j]));
 }
 check(h1<=input&&h2<=output);
 check(exact<=2n*(h1+h2));
 check(exact<=h1+h2||((exact-h1-h2)**2n<=4n*h1*h2));
 check(cells<=4*dim);
}
for(let n=1;n<24;n++)for(let i=0;i<10*n;i++)for(let j=0;j<=10*n;j++){
 const delta=i-j;if(delta>=1&&delta<=n){const a=Math.floor(i/n),b=Math.floor(j/n);check(a===b||a===b+1)}
}
console.log(count+" exact rectangular-source, thermal-weight and half-open-bin assertions");
