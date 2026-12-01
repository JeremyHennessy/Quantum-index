// Algebra checks on deterministic spectra and nonnegative state weights.
import assert from 'node:assert/strict';
let s=4321;function rnd(){s=(Math.imul(1664525,s)+1013904223)>>>0;return (s+.5)/4294967296;}
let checked=0,tight=0;
for(let j=0;j<4000;j++){
 const p0=.7+.3*rnd(),t=[rnd(),rnd(),rnd()],sum=t.reduce((a,b)=>a+b,0),p=[p0,...t.map(x=>x*(1-p0)/sum)];
 const e=.3*rnd(),u=[rnd(),rnd(),rnd()],su=u.reduce((a,b)=>a+b,0),v=[1-e,...u.map(x=>x*e/su)];
 const P=p.reduce((a,x)=>a+x*x,0),A=p.reduce((a,x,i)=>a+x*v[i],0);
 if(P<=.5||A<=.5)continue;
 const cap=(Math.sqrt(P)-A)/(2*Math.sqrt(P)-1);
 assert.ok(e<=cap+1e-12);assert.ok(e<=(1-A)/P+1e-12);
 checked++;if(cap<(1-A)/P)tight++;
}
function error(e){const eta=2*Math.sqrt(2*e),D=1-e;return 4*((eta+2*e)/D+eta*eta/(D*D));}
let lo=0,hi=1e-4;for(let i=0;i<96;i++){const m=(lo+hi)/2;if(error(m)<=1e-5)lo=m;else hi=m;}
assert.ok(lo>7.8e-13&&lo<7.82e-13);
console.log(JSON.stringify({checked,tight,epsilonSquared:lo,epsilon:Math.sqrt(lo)}));
