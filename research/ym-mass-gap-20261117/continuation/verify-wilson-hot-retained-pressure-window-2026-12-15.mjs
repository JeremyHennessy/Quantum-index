import assert from 'node:assert/strict';
// Exponents in quarters using t=4s; retain a strict margin 2<s<3.
const rows=[];
for(const t of [9,10,11]){
 // Powers in units of 1/16 after epsilon=N^(-1/2).
 const normalizedGradient=16-t;
 const normalizedError=8-(t-8);
 assert.equal(normalizedGradient,normalizedError);
 const maxVolumeExponent=48/(16-t);
 assert.equal((16-t)*maxVolumeExponent,48);
 rows.push({s:t/4,normalizedVolumeCost:(16-t)/16,maxPowerOfInverseCoupling:maxVolumeExponent});
}
// A one-link representative of the canonical plus Lie term is odd under reversing both momenta.
// W,C even degree-zero axis functions: A=n_x^2 and B=n_y*n_z with position-dependent multipliers.
const pder=(p,j,k)=>{
 const I=Math.hypot(...p), n=p.map(x=>x/I);
 return p.map((_,l)=>((l===j?n[k]:0)+(l===k?n[j]:0)-2*n[j]*n[k]*n[l])/I);
};
const dot=(a,b)=>a.reduce((u,x,i)=>u+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function sample(p){
 const n=p.map(q=>q/Math.hypot(...p)), a=pder(p,0,0), b=pder(p,1,2);
 return n[0]**2*b[0]-n[1]*n[2]*a[1]+dot(p,cross(a,b));
}
let checks=0;
for(let x=1;x<=5;x++)for(let y=-4;y<=4;y++)for(let z=-3;z<=3;z++){
 const p=[x,y,z], t=sample(p);
 assert(Math.abs(sample(p.map(q=>-q))+t)<1e-13);
 for(const lambda of [0.5,2,4])assert(Math.abs(lambda*sample(p.map(q=>lambda*q))-t)<1e-13);
 checks++;
}
console.log(JSON.stringify({balance:rows,oddnessAndRadiusFixtures:checks}));
