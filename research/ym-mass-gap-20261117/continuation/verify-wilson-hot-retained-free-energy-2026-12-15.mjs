import assert from 'node:assert/strict';
const pairs=(x,y)=>x[0]*y[1]-x[1]*y[0];
const a=(x,y)=>[x/2,y/2];
let unequal=0;
for(let x=-8;x<=8;x++)for(let y=-8;y<=8;y++){
 const bx=[-(x*x*x)/16,-(y*y*y)/16];
 const z5=pairs(a(x,y),bx.map(v=>4*v))+pairs(bx,a(x,y).map(v=>2*v));
 assert.equal(z5||0,x*y*(x*x-y*y)/16 || 0);
 if(z5!==0)unequal++;
}
assert.equal((3/8)/24-((1/2)**2)/8,-1/64);
assert.equal(unequal,224);
console.log(JSON.stringify({exactDyadicPoissonChecks:289,nonzeroDerivativeCommutators:224,besselQuarticExact:true}));
