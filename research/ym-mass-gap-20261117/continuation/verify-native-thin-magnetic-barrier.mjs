// node verify-native-thin-magnetic-barrier.mjs
// Exact rational path-separation and signed interpolation algebra, not a lattice simulation.
import assert from 'node:assert/strict';
let seed=71026, checks=0, sgn=[0,0];
const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12)%n;
const F=n=>Array.from({length:n},()=>BigInt(rnd(105)-53));
const abs=x=>x<0n?-x:x, sum=(a,f)=>a.reduce((s,x)=>s+f(x),0n);
const peak=a=>a.reduce((a,b)=>abs(b)>a?abs(b):a,0n);
for(let iter=0;iter<200;iter++){
 const l=3+rnd(5),r=3+rnd(6),f=F(l),g=F(r), D=BigInt(8+rnd(21));
 const W1=Array.from({length:l},()=>BigInt(1+rnd(91))),W2=Array.from({length:r},()=>BigInt(1+rnd(71)));
 const get=()=>[D*D,D*(D+1n),(D+1n)**2n][rnd(3)];
 const all=[];
 for(let i=0;i<l;i++)for(let j=0;j<r;j++)all.push({i,j,rf:W1[i]*W2[j],a:get(),b:get(),v:BigInt(rnd(8))});
 const Z0=sum(all,o=>o.rf),Z1=sum(all,o=>o.rf*o.a*o.b);
 for(const x of all){
  assert(x.a*x.b*Z0*D**4n<=Z1*(D+1n)**4n);
  assert(x.a*x.b*Z0*(D+1n)**4n>=Z1*D**4n);checks+=2;
 }
 const mass=x=>x.rf*x.a*x.b, mx=sum(all,x=>mass(x)*f[x.i]), my=sum(all,x=>mass(x)*g[x.j]);
 const xy=sum(all,x=>mass(x)*f[x.i]*g[x.j]);
 assert(D*abs(xy*Z1-mx*my)<=45n*Z1**2n*peak(f)*peak(g));checks++;
 if(xy*Z1-mx*my>0n)sgn[0]++;if(xy*Z1-mx*my<0n)sgn[1]++;
 // Evaluate log-t derivative of the original connected moment and reconstruct
 // independently from the explicit centered product with W.
 const t=BigInt(1+rnd(5)),tw=x=>mass(x)*t**x.v;
 const z=sum(all,tw),mz=sum(all,x=>tw(x)*x.v);
 const a=sum(all,x=>tw(x)*f[x.i]),b=sum(all,x=>tw(x)*g[x.j]),c=sum(all,x=>tw(x)*f[x.i]*g[x.j]);
 const ad=sum(all,x=>tw(x)*f[x.i]*x.v),bd=sum(all,x=>tw(x)*g[x.j]*x.v),cd=sum(all,x=>tw(x)*f[x.i]*g[x.j]*x.v);
 const derivative=(cd*z+c*mz-ad*b-a*bd)*z-2n*(c*z-a*b)*mz;
 const centered=sum(all,x=>tw(x)*(f[x.i]*z-a)*(g[x.j]*z-b)*(x.v*z-mz));
 assert.equal(centered,derivative*z);checks++;
}
assert(sgn.every(x=>x>0));
console.log(JSON.stringify({checks,signs:sgn,fixtures:200}));
