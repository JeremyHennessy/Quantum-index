/* Compact SU(2) radial conditional mean for two side arrangements. */
const mean=k=>{const n=8192,a=Math.sqrt(1+k),b=Math.min(20,Math.PI*a);let z=0,g=0;for(let j=0;j<n;j++){const t=(j+.5)*b/n/a,w=Math.sin(t)**2*Math.exp(-2*k*Math.sin(t/2)**2);z+=w;g+=w*Math.cos(t);}return g/z;};
for(const beta of [100,400,1000,4000]){
 const angle=1/Math.sqrt(beta),s=Math.cos(2*angle);
 const cancelling=beta*(1-mean(2*beta)),aligned=beta*(1-s*mean(2*beta*s));
 if(Math.abs(cancelling-.75)>4/beta||Math.abs(aligned-2.75)>4/beta)throw Error(JSON.stringify({beta,cancelling,aligned}));
 console.log(JSON.stringify({beta,cancelling,aligned}));
}
