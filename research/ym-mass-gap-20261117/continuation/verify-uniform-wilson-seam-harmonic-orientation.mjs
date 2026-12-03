import assert from 'node:assert/strict';
let green=0,remainder=0,scales=0;
for(const L of [12,24,36,60])for(const m of [.005,.06,.29,1,3.5,6,8])for(const d of [2,4,6]){
 let x=0;
 for(let k=0;k<L;k++){
  const p=2*Math.PI*k/L;
  x+=Math.cos(d*p)/(m+2-2*Math.cos(p))/L;
 }
 assert(x>=10**(-(d+1))-1e-12);
 assert(m*x<=1+1e-12);green++;
}
let seed=10961;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%109)/108;
for(const M of [12,100,400,1000,2200])for(const θ of [.0001,.002,.02,.1,.2]){
 let a=0,b=0;
 for(let i=0;i<M;i++){const x=(2*rand()-1)*θ;a+=Math.log1p(x);b+=x-x*x/2;}
 assert(Math.abs(a-b)<2*M*θ**3);remainder++;
}
for(const L of [12,24,36,48])for(const d of [12,24,36,60]){
 const area=L*L,loops=(L/12)**2,near=d/12;
 assert.equal(loops*near,area*d/12**3);scales++;
}
console.log({positiveCrossGreenChecks:green,uniformTraceLogChecks:remainder,extensiveCounts:scales});
