import assert from 'node:assert/strict';
let state=90210;
function R(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;}
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);
const q=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const conj=a=>a.map((x,i)=>i?-x:x), dirs=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const unit=()=>{const a=Array.from({length:4},()=>2*R()-1),n=Math.sqrt(dot(a,a));return a.map(x=>x/n);};
const rl=(a,b,c,d)=>q(q(a,b),q(conj(c),conj(d)))[0];
const close=(a,b,eps=1e-10)=>assert(Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b)));
let checks=0;
for(let i=0;i<400;i++){
 const U=Array.from({length:4},unit),c=rl(...U);let L=0,G=0;
 for(let k=0;k<4;k++){
  let g=0;
  for(const d of dirs){
   const V=U.slice(),A=U.slice(),H=.11,Vh=[Math.cos(H),...d.slice(1).map(x=>x*Math.sin(H))];
   V[k]=q(d,U[k]);A[k]=q(Vh,U[k]);
   const y=rl(...V);g+=y*y;
   close(rl(...A),c*Math.cos(H)+y*Math.sin(H));checks++; L+=c;
  }
  close(g,1-c*c);checks++;G+=g;
 }
 close(L,12*c);assert(G<=8*(1-c)+1e-12);checks+=2;
}
for(const t of [.1,.25,1,2,4,8,20,50,100]){
 let z=0,m=0,y=0;
 for(let j=1;j<4096;j++){const a=Math.PI*j/4096,x=Math.cos(a),s=Math.sin(a),w=s*s*Math.exp(t*(x-1));z+=w;m+=x*w;y+=s*s*w;}
 m/=z;y/=z;close(3*m,t*y);
 // On one Haar-distributed plaquette safety test all four link gradients contribute.
 const gs=4*y, ts=t*t*y; close(12*m,2*Math.sqrt(gs*ts));
 checks+=2;
}
for(let i=0;i<1000;i++){
 const x=Array.from({length:10},()=>[10**(4*R()-2),10**(4*R()-2)]);
 const sum=f=>x.reduce((v,[w,c])=>v+c*f(w),0);
 const m1=sum(w=>w),m3=sum(w=>w**3),L2=2*m3/m1,L=Math.sqrt(L2),r=10**(2*R()-1);
 assert(sum(w=>w<=L?w:0)>=m1/2*(1-1e-12));checks++;
 assert(sum(w=>w/((w*w+r*r)*(w*w+4*r*r)*(w*w+9*r*r)))>=m1/(2*(L2+r*r)*(L2+4*r*r)*(L2+9*r*r))*(1-1e-12));checks++;
 for(const p of [0,1,5]){ assert(sum(w=>w**(-p))>=m1*(m1/m3)**((p+1)/2)*(1-1e-12));checks++; }
 assert(sum(w=>w**2)<=Math.sqrt(m1*m3)*(1+1e-12));checks++;
}
for(const e of [.1,.01,.001]){close(e*(1/e),1);close(e**3/e,e*e);assert(e**(-6)>1e5);checks+=3;}
console.log(JSON.stringify({checks}));
