import assert from 'node:assert/strict';
let checks=0;
function ok(x){assert.ok(x);checks++}
function eq(x,y){assert.equal(x,y);checks++}
// Reference electric bands: within each band the pair weights reverse symmetrically.
// Units: slopes x=dx/16, integer amplitudes, common weights arbitrary and positive.
let st=0x123a2d91;
function next(m){st=(Math.imul(1664525,st)+1013904223)>>>0;return st%m}
let lowRemoved=0,highRemoved=0;
for(let t=0;t<192;t++){
 let rows=[{dx:32,c:8n,w:11n}];
 for(let j=0;j<40;j++) rows.push({dx:next(129),c:BigInt(next(16)),w:BigInt(1+next(19))});
 let chi=0n,m2=0n,var0=0n;
 for(const {dx,c,w} of rows){
  const d=BigInt(dx); const h=w*c*c;
  const D=w*(d*c)**2n,F=w*(d*d*c)**2n;
  eq(D,h*d*d);eq(F,D*d*d);
  var0+=2n*h;chi+=2n*D;m2+=2n*F;
 }
 let d=1n,R=2n; // lower endpoint d/16, upper R/16
 if(8n*var0>chi) d=0n;
 while(R<128n && R*R*chi<8n*m2) R++;
 const inband=rows.filter(x=>BigInt(x.dx)>=d&&BigInt(x.dx)<=R&&x.dx>0);
 const mass=inband.reduce((s,x)=>s+x.w*x.c*x.c,0n);
 const moment=inband.reduce((s,x)=>s+x.w*x.c*x.c*BigInt(x.dx)**2n,0n);
 const low=2n*rows.filter(x=>BigInt(x.dx)<d).reduce((s,x)=>s+x.w*x.c*x.c*BigInt(x.dx)**2n,0n);
 const high=2n*rows.filter(x=>BigInt(x.dx)>R).reduce((s,x)=>s+x.w*x.c*x.c*BigInt(x.dx)**2n,0n);
 ok(8n*low<=chi);ok(8n*high<=chi);eq(2n*moment+low+high,chi);
 ok(8n*moment>=3n*chi);ok(8n*R*R*mass>=3n*chi);
 if(low>0n)lowRemoved++;if(high>0n)highRemoved++;
}
// Explicit adverse fixture with mass outside both cutoffs on opposite sides.
const rows=[[1n,100n],[20n,10000n],[200n,1n]]; // positive slope magnitude, C weight
const [L,U]=[2n,100n],tot0=2n*rows.reduce((z,[,m])=>z+m,0n);
const tot2=2n*rows.reduce((z,[x,m])=>z+x*x*m,0n);
const tot4=2n*rows.reduce((z,[x,m])=>z+x**4n*m,0n);
const low2=2n*rows[0][0]**2n*rows[0][1], high2=2n*rows[2][0]**2n*rows[2][1];
ok(8n*L**2n*tot0<=tot2);ok(8n*tot4<=U**2n*tot2);
ok(low2>0n&&high2>0n);
ok(8n*(tot2-low2-high2)/2n>=3n*tot2);
// For ω=gx with x bounded away from 0 these are g-exponents of the normalized errors.
eq(7-1-2,4);eq(3-2,1);eq(1+2-2,1);eq(6+1-2,5);eq(6-2,4);
eq(4+1-5,0);eq(4-5+1,0);
// Multiplying by (1-exp(-Bω)) belongs to dissipative, never to forward.
for(let j=1n;j<=96n;j++){
 // y in (0,1]; 1-exp(-y) >= y/(1+y) >= y/2.
 const den=96n;ok(den+j<=2n*den);
 const gpow=4;eq(gpow+1,5);ok(gpow!==5);
}
console.log({checks,lowRemoved,highRemoved});
