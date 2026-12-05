// Diagnostic fixture; not a substitute for the proof.
import assert from "node:assert/strict";
let determinants=0,green=0,caps=0,chi=0;
const close=(a,b)=>assert.ok(Math.abs(a-b)<2e-12*(1+Math.abs(b)), `${a} != ${b}`);
for(let q=3;q<=27;q++) for(const lambda of [1e-6,0.021,0.25,1,2,4]) {
  const c=1/(lambda+2),k=1/Math.sqrt(1+4*c),r=2*c/(1+2*c+Math.sqrt(1+4*c)),x=r**q;
  for(let j=0;j<=16;j++) {
    const phi=Math.PI*j/16;
    let logDet=0;
    for(let l=0;l<q;l++) {
      const w=(2*Math.PI*l+phi)/q;
      logDet+=Math.log(1+2*c-2*c*Math.cos(w));
    }
    close(logDet,q*Math.log(c/r)+Math.log(1-2*x*Math.cos(phi)+x*x));
    determinants++;
    const e=(1-x*x)/(1-2*x*Math.cos(phi)+x*x);
    assert.ok(Math.abs(e-1)<=2*x/(1-x)+1e-14);
    const lr=-Math.log1p(-((e-1)**2))/2;
    assert.ok(lr<=4*x*x+1e-26);
    chi++;
    for(let d=0;d<q;d++){
      let fr=0,fi=0,ir=0,ii=0;
      for(let l=0;l<q;l++) {
        const w=(2*Math.PI*l+phi)/q,wt=1/(q*(1+2*c-2*c*Math.cos(w)));
        fr+=wt*Math.cos(w*d); fi+=wt*Math.sin(w*d);
      }
      for(let n=-12;n<=12;n++) {
        const wt=k*r**Math.abs(d+n*q);
        ir+=wt*Math.cos(n*phi); ii-=wt*Math.sin(n*phi);
      }
      close(fr,ir); close(fi,ii); green++;
      if(d){assert.ok(Math.hypot(fr,fi)/(k*e)<= (r**d+r**(q-d))*(1+x)/(1-x)**2+1e-13);caps++;}
    }
  }
}
console.log(JSON.stringify({determinants,green,caps,chi}));
