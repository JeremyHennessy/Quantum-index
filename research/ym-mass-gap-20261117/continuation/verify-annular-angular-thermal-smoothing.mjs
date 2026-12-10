const checked=(p,m)=>{if(!p)throw Error(m);};
const quad=(fn,a,b,n=4096)=>{let out=0;for(let j=0;j<n;j++)out+=fn(a+(j+.5)*(b-a)/n);return out*(b-a)/n;};
const sinc=x=>x===0?1:Math.sin(x)/x;
let angular=0, fourier=0;
for(const q of [.55,.6,.7,1.1])for(const r of [0,.5,1,3,7,13,23]){
 checked(Math.abs(quad(x=>Math.cos(q*r*x),-1,1)/2-sinc(q*r))<1e-6,"spherical angular integral");
 angular++;
}
for(const n of [7,9,15,25])for(const a of [0,.2,1])for(const t of [1,2,3]){
 const f=m=>m===0?1:m===t?a:0;
 let cs=[];
 for(let r=0;r<n;r++){
  let val=0;for(let j=0;j<n;j++)val+=f(j)*f((j+r)%n);cs.push(val);
 }
 for(let k=0;k<n;k++){
  const p=2*Math.PI*k/n;
  checked(Math.abs(cs.reduce((s,x,r)=>s+x*Math.cos(p*r),0)-(1+a*a+2*a*Math.cos(p*t)))<1e-12,"exact spectators' momentum factors");
  fourier++;
 }
}
const g=x=>Math.max(0,Math.min(1,4*(x-.25),2*(1.5-x)));
const amps=[],c=.42,q0=.6,b=c/(2*q0);
const re=quad(x=>g(x)*(Math.cos(b*x)-2*Math.cos(b*(x-2))+Math.cos(b*(x-4))),.25,1.5);
const im=-quad(x=>g(x)*(Math.sin(b*x)-2*Math.sin(b*(x-2))+Math.sin(b*(x-4))),.25,1.5);
const phi=Math.PI/2-Math.atan2(im,re),target=Math.hypot(re,im);
for(const r of [512,2048,8192,32768]){
 const w=(2*Math.PI*Math.round((r*q0-phi)/(2*Math.PI))+phi)/r, d=c/r;
 const f=s=>{const q=Math.sqrt(w*w-s);return q+Math.sin(r*q)/r;};
 const val=d*quad(x=>g(x)*(f(d*x)-2*f(d*(x-2))+f(d*(x-4))),.25,1.5);
 const ratio=val*r/d;
 checked(Math.abs(ratio-target)<.016*target,"positive individual high-distance spectra attain the angular exponent");
 amps.push({r,normalized:ratio});
}
console.log(JSON.stringify({angular,fourier,target,amps},null,2));
