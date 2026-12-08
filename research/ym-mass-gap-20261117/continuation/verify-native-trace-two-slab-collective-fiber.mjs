let checks=0;
for(const N of [8,12,16,28,44,76,128,256])for(const u of [-.75,-.2,0,.12,.5])for(const v of [-.8,-.24,0,.25,.77]){
 const z=u*u+v*v,a=1/N;
 const f=Array.from({length:N},(_,j)=>u*Math.cos(2*Math.PI*j/N)+v*Math.sin(2*Math.PI*j/N));
 let m2=0,m4=0,h=0,hop=0;
 for(let j=0;j<N;j++){m2+=f[j]**2/N;m4+=f[j]**4/N;h+=f[j]**2*Math.cos(4*Math.PI*j/N)/N;hop+=(f[(j+1)%N]-f[j])**2/N;checks+=4;}
 if(Math.abs(m2-z/2)+Math.abs(m4-3*z*z/8)+Math.abs(h-(u*u-v*v)/4)+Math.abs(hop-2*Math.sin(Math.PI*a)**2*z)>1e-12)throw Error("moments");
}
let Z=0,M=0;for(let i=0;i<48000;i++){
 const r=(i+.5)/10000,w=r*Math.exp(-.75*r**4);Z+=w;M+=r**4*w;
}
if(Math.abs(M/Z-2/3)>1e-8)throw Error("quartic moment");
console.log({discreteMoments:checks,criticalFourthMoment:M/Z});
