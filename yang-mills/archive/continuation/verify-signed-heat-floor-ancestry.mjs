import assert from 'node:assert/strict';
let n=0;
for(let j=1;j<=192;j++){
 const P=[.08,.21,.4,.31], q=.0002+.001*(j%41), g=P.map((_,i)=>1-q*(.5+.45*Math.sin(i+j*j)));
 const Z=P.reduce((s,p,i)=>s+p*g[i],0),Q=P.map((p,i)=>p*g[i]/Z),R=Q.map((r,i)=>r/P[i]);
 const chi=R.reduce((s,r,i)=>s+P[i]*(r-1)**2,0),h=Q.reduce((s,p,i)=>s+(Math.sqrt(p)-Math.sqrt(P[i]))**2,0);
 const K=P.reduce((s,p,i)=>s+p*Math.log(p/Q[i]),0);
 const O=P.map((_,i)=>Math.sin((i+2)*j*.19)+1e2*(j%7)), m=P.reduce((s,p,i)=>s+p*O[i],0), mt=Q.reduce((s,p,i)=>s+p*O[i],0);
 const v=P.reduce((s,p,i)=>s+p*(O[i]-m)**2,0),u=Q.reduce((s,p,i)=>s+p*(O[i]-m)**2,0);
 assert.ok(Math.abs(mt-m)<=Math.sqrt(chi*v)+1e-12);n++;
 assert.ok(Math.abs(mt-m)**2<=2*h*(v+u)+1e-12);n++;
 assert.ok(h<=K+1e-12);n++;
 assert.ok(chi<=4*q*q+1e-12);n++;
 let exactProduct=0;
 for(let k=0;k<64;k++){
  const i=k%4,j=(k>>2)&3,l=(k>>4)&3;
  exactProduct+=P[i]*P[j]*P[l]*(R[i]*R[j]*R[l]-1)**2;
 }
 assert.ok(Math.abs(exactProduct-Math.expm1(3*Math.log1p(chi)))<1e-12);n++;
}
console.log(n+" conditional variance centering and tensor product likelihood checks passed");
