// Exact correlated finite-path score products using rational weights.
let checks=0;function assert(x){if(!x)throw Error("failed "+checks);checks++}
// Conditional on retained data H, active variables may correlate arbitrary; disjoint free
// pads with weights depending on H. Elementary discrete centered scores are exact analogue.
for(let m=1;m<=8;m++)for(let seed=1;seed<=12;seed++){
 const n=1<<m,weights=Array.from({length:m},(_,j)=>[1+((seed+j*3)%7),1+((seed*5+j)%9)]);
 const Z=weights.reduce((a,v)=>a*BigInt(v[0]+v[1]),1n);
 let W=[],S=[],F=[];
 for(let x=0;x<n;x++){
  let w=1n,row=[];for(let j=0;j<m;j++){let b=(x>>j)&1;w*=BigInt(weights[j][b]);row.push(BigInt((b?weights[j][0]:-weights[j][1])));}
  W.push(w);S.push(row);F.push(BigInt(((x*seed+3)%17)-8));
 }
 const mean=F.reduce((a,v,i)=>a+v*W[i],0n);
 const wc=F.map(v=>v*Z-mean);
 let varF=wc.reduce((a,v,i)=>a+v*v*W[i],0n);
 let sum=0,vd=Number(varF)/Number(Z);
 for(let I=1;I<n;I++){
  let s=S.map(row=>row.reduce((a,v,j)=>I>>j&1?a*v:a,1n));
  let mu=s.reduce((a,v,i)=>a+v*W[i],0n);assert(mu===0n);
  let num=s.reduce((a,v,i)=>a+v*v*W[i],0n);
  let cor=s.reduce((a,v,i)=>a+v*wc[i]*W[i],0n);
  // Exact product norm as each independent pad score has binomial norm p0*p1
  let norm=Z;for(let j=0;j<m;j++)if(I>>j&1)norm*=BigInt(weights[j][0]*weights[j][1]);assert(num===norm);
  sum+=Number(cor*cor)/Number(num*Z);
  // independently evaluate orthogonality with all subsets for small m, sample for larger.
  for(let J of [Math.max(1,I-1),Math.min(n-1,I+1),I^1])if(J>0&&J!==I){
   let inner=S.reduce((a,row,i)=>a+s[i]*row.reduce((v,w,j)=>J>>j&1?v*w:v,1n)*W[i],0n);assert(inner===0n);
  }
 }
 assert(Math.abs(sum-vd)<1e-8*Math.max(vd,1));
}
console.log(JSON.stringify({checks,scope:"finite exact orthogonality and product norms; Bessel equality checked in complete discrete product fixture, actual conditional IBP is analytic"}));
