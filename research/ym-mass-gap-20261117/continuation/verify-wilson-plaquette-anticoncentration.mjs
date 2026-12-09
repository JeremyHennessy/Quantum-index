// node continuation/verify-wilson-plaquette-anticoncentration.mjs
const ok=(x)=>{if(!x)throw new Error("verification assertion failed")};
const midpoint=(g,x0,x1,n=8192)=>{let total=0,h=(x1-x0)/n;for(let i=0;i<n;i++)total+=g(x0+(i+.5)*h);return total*h};
const Z=(l)=>{const scale=Math.sqrt(Math.max(l,1));return 2/Math.PI/scale*midpoint(t=>Math.exp(-2*l*Math.sin(t/(2*scale))**2)*Math.sin(t/scale)**2,0,Math.min(Math.PI*scale,16))};
const scaledSinh=(z)=>z===0?1:-Math.expm1(-2*z)/(2*z);
const halfDistance=(x,y)=>{const a=Math.sqrt(Math.max(0,1-x*x)),b=Math.sqrt(Math.max(0,1-y*y));return ((x-y)**2+(a-b)**2)/2};
const rho=(l,b,s,z0)=>{const A=Math.sqrt(Math.max(0,1-s*s)),B=Math.sqrt(Math.max(0,1-b*b));return (2/Math.PI)*A*Math.exp(-l*halfDistance(s,b))*scaledSinh(l*A*B)/z0};
let densities=0,integrations=0,tailBounds=0,packings=0,packingEdges=0;
for(const l of [0,.01,.5,1,2,8,32,128,512,2048,4096,16384]){
 const n=Z(l);
 if(l>=1)ok(n>=(4/(3*Math.PI*Math.E))*l**(-1.5));
 for(const b of [-1,-.999,-.9,-.3,0,.3,.9,.999,1]){
  const fun=(th)=>rho(l,b,Math.cos(th),n)*Math.sin(th);
  const integral=midpoint(fun,0,Math.PI);
  ok(Math.abs(integral-1)<5e-6);integrations++;
  for(let j=0;j<=1500;j++){
   const th=Math.PI*j/1500,s=Math.cos(th),f=rho(l,b,s,n);ok(f>=0);
   ok(f<=(l>=1?6*Math.E*l:(2/Math.PI)*Math.exp(2)));
   ok(Math.abs(f-rho(l,-b,-s,n))<1e-10*Math.max(1,f));densities++;
  }
  for(const delta of [1/128,1/4,1]){
   const beta=Math.max(1,l/6),theta=2*Math.asin(Math.sqrt(delta/(2*beta)));
   const p=midpoint(fun,0,theta,4096);ok(p<=64*delta**1.5);tailBounds++;
  }
 }
}
for(let L=4;L<=120;L++){
 const m=L*L,colors=Array(m).fill(-1);
 const neighbors=(i)=>{const x=i%L,y=Math.floor(i/L);return [((x+1)%L)+y*L,((x+L-1)%L)+y*L,x+((y+1)%L)*L,x+((y+L-1)%L)*L]};
 for(let i=0;i<m;i++){const used=new Set(neighbors(i).map(j=>colors[j]));colors[i]=[0,1,2,3,4].find(x=>!used.has(x));ok(colors[i]!==undefined);}
 const buckets=[0,0,0,0,0];
 for(let i=0;i<m;i++){buckets[colors[i]]++;for(const j of neighbors(i)){ok(colors[i]!==colors[j]);packingEdges++;}}
 ok(5*Math.max(...buckets)>=m);packings++;
}
// Rational upper bound e<11/4: the tail after 1/3! is at most
// 1/4! times 1/(1-1/5); the displayed fraction is smaller than 11/4.
ok(4n*(8n*96n+15n)<11n*3n*96n);
ok(36n*11n<400n);
ok(11n*11n*432n<64n*64n*16n);
ok(128n*128n*64n<128n**3n); // (128*(1/128)^(3/2)) < 1/8
console.log(JSON.stringify({directionalDensityChecks:densities,independentQuadratures:integrations,capControls:tailBounds,periodicPackings:packings,packingNeighborChecks:packingEdges,exactConstantChecks:4}));
