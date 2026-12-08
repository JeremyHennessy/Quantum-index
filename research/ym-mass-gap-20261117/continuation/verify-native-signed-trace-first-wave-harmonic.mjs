let n=0,max=0;
for(const N of [9,17,26,43,83,149,311,623])for(const d of [.0002,.003,.02,.1,.3,1,3]){
 const a=1/N,ka=Math.asin(Math.sqrt(Math.sin(Math.PI/N)**2+d/(4*N*N)))*N,z=Math.sqrt(d/3);
 const f=Array.from({length:N},(_,i)=>Math.cos(2*Math.PI*i/N));
 const st=Math.sin(ka/N);
 let avg=0,harm=0;
 for(let i=0;i<N;i++){
  const y=Math.sin(z*f[i]/N)**2;
  const x=2*y*(y-2*st*st)+4*Math.sin(z*(f[(i+1)%N]-f[i])/(2*N))**2;
  const v=x/(a**4);avg+=v/N;harm+=v*Math.cos(4*Math.PI*i/N)/N;n++;
 }
 const expected=-(ka**2+Math.PI**2)*z*z+z**4/2;
 max=Math.max(max,Math.abs(harm-expected)*N/z**2);
 if(Math.abs(harm-expected)*N/z**2>70)throw Error("harmonic");
 if(!(Math.abs(avg/d**2+1/12)<.017))throw Error("mean");
}
console.log({compactSites:n,scaledHarmonicError:max});
