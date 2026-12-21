let n=0;const ck=x=>{if(!x)throw Error('check '+n);n++};
for(let ei=0n;ei<9n;ei++)for(let ej=0n;ej<9n;ej++)for(let r=20n;r<=56n;r++)
for(const di of [-5n,-1n,0n,3n,8n])for(const dj of [-6n,-1n,0n,1n,7n]){
  // kappa=1, charged->physical D entries equal di,dj; signed reciprocal filter Z=-D.
  const F_i=-(r-ei)*di,F_j=-(r-ej)*dj;
  const comm=F_i*(-dj)-di*F_j;
  ck(comm===(2n*r-ei-ej)*di*dj);
  const shifted=2n*di*dj*r-(ei+ej)*di*dj;
  ck(shifted===comm);
  // W is -comm/12. Compare the numerator in the old mixed pairing, at denominator 12.
  const old=-(12n+ei+ej)*(-comm);
  if(comm!==0n&&ei+ej>0n) ck(old!==12n*shifted);
}
for(let L=3;L<=23;L++){
 const counts=[];
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const d=[x,y,z].reduce((s,o)=>s+Math.min(o,L-o),0);
  counts[d]=(counts[d]||0)+1;
 }
 for(let d=0;d<counts.length;d++)ck(counts[d]<=6*(1+d)**2);
}
for(let k=1;k<1000;k++){
 const t=k/250, sinc=Math.sin(t/20)/(t/20);
 ck(t*sinc**10>0);if(t>=1&&t<=2)ck(t*sinc**10>.99);
}
console.log(n);
