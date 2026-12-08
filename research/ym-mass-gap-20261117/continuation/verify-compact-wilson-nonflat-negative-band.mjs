// Independent rational Taylor check by multiplying actual plaquette quaternion jets.
// Coefficients are integer numerators; active single links have common denominator d.
const plus=(p,q)=>p.map((v,i)=>v+q[i]);
const scale=(a,p)=>p.map(v=>a*v);
const zero=()=>[0n,0n,0n,0n];
const Q=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const mul=(p,q)=>[0,1,2].map(k=>p.slice(0,k+1).reduce((v,r,i)=>plus(v,Q(r,q[k-i])),zero()));
const conj=p=>p.map(([a,b,c,d])=>[a,-b,-c,-d]);
let n=0;
for(const [s,c,d] of [[0n,1n,1n],[3n,4n,5n],[5n,12n,13n],[8n,15n,17n],[7n,24n,25n],[20n,21n,29n],[1n,0n,1n]]) {
 for(let g=-8n;g<=8n;g++) for(let h=-8n;h<=8n;h++) {
  // Twice-the-sine scaling: exp(2 ε g J)=1+2εg J−2ε²g²+...
  const u=(k,axis)=>axis===1 ? [[c,s,0n,0n],[0n,0n,2n*k*c,-2n*k*s],[-2n*k*k*c,-2n*k*k*s,0n,0n]]
  : [[c,0n,s,0n],[0n,2n*k*c,0n,2n*k*s],[-2n*k*k*c,0n,-2n*k*k*s,0n]];
  const a=u(g,1),b=u(g,2);
  const comm=mul(mul(mul(a,b),conj(a)),conj(b));
  if(-comm[2][0]!==-16n*g*g*s*s*c*c)throw Error('comm');
  n++;
  for(let axis=1;axis<=2;axis++){
   const p=mul(u(g,axis),conj(u(h,axis)));
   if(-p[2][0]!==2n*d*d*(g-h)**2n)throw Error('mixed');
   n++;
  }
 }
}
let m=0;
for(let N=8;N<=2048;N++) {
 const t=2*Math.PI/N;
 if(!(Math.sin(2*t)**2>4*Math.sin(Math.PI/N)**2))throw Error('first mode');
 for(const s of [1/11,1/15,1/19]){
   const K=Math.floor(N*s/(8*Math.PI));
   for(let i=-K;i<=K;i++)for(let j=-K;j<=K;j++)if(i||j){
      const l=4*(Math.sin(Math.PI*i/N)**2+Math.sin(Math.PI*j/N)**2);
      if(!(l<Math.sin(2*s)**2))throw Error('band');
      m++;
   }
 }
}
console.log({exactPlaquetteJets:n,numericalBandChecks:m});
