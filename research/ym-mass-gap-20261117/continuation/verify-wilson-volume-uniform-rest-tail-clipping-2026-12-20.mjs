// Arithmetic replay of the space-time split and the calibrated moving-cutoff budget.
export function verify(){
 let checks=0,seed=7302026,maxRatio=0;
 const ok=x=>{if(!x)throw Error("assertion "+checks);checks++};
 const U=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const c=.34,mu=.6,v=1.7;
 for(let j=0;j<5500;j++){
   const L=180*U(),k=Math.exp(28*U()),time=180*U();
   const R=Math.ceil((v*time+Math.log1p(time)+4*Math.log(1+k)+c*L+1)/mu);
   let sum=0;
   const cap=Math.exp(-c*L);
   for(let d=0;d<=R+130;d++){
      const shells=d?24*d*d+2:1;
      const logTail=4*Math.log(1+k)+Math.log1p(time)+v*time-mu*d;
      sum+=shells*Math.exp(Math.min(-c*L,logTail));
   }
   const bound=cap*(1+R)**3;
   ok(Math.exp(4*Math.log(1+k)+Math.log1p(time)+v*time-mu*R)<=cap+1e-10*cap);
   ok(sum<=150*bound);maxRatio=Math.max(maxRatio,sum/bound);
 }
 for(let j=0;j<11000;j++){
   const index=j%95+1, r=2**(-index),timeScale=Math.exp(30*U()),Z=Math.exp(60*U()),k=Math.exp(25*U());
   const A=1+timeScale/r+Math.log(2+k), L=100*(1+index+Math.log(A)+Math.log(1+Z)+Math.log(1+1/r));
   const logDebit=2*Math.log(Z)-c*L+3*Math.log(A+L)-5*Math.log(r);
   ok(logDebit<=-index*Math.log(2));
   const onlyFixedClip=2*Math.log(1e-5)-5*Math.log(r);
   if(index>30)ok(onlyFixedClip>0);
 }
 const sinc=x=>x===0?1:Math.sin(x)/x;
 for(let j=0;j<=10000;j++){let z=1+j/10000;ok(z*sinc(z/20)**10>.9)}
 return {checks,maxRatio}
}
if(typeof process!=="undefined"&&process.argv[1]&&import.meta.url.endsWith(process.argv[1])) console.log(JSON.stringify(verify()));
