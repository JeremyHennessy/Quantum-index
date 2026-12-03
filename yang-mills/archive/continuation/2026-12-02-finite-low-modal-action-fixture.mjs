/* Exact compact face prices against temporal/tangential action error envelopes. */
const assert=(v,m)=>{if(!v)throw Error(m);};
const qmul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const norm=x=>Math.hypot(...x),e=x=>{const r=norm(x);return r?[Math.cos(r),...x.map(v=>v*Math.sin(r)/r)]:[1,0,0,0];};
const minus=(a,b)=>a.map((x,i)=>x-b[i]);let state=2177;const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/2**32);
for(let i=0;i<2048;i++){
 const d=10**(-3+(i%12)/3),v=()=>Array.from({length:3},()=>d*(rnd()-.5)),q=[v(),v(),v(),v()];
 const [x,y]=q,M=norm(x)+norm(y),delta=norm(minus(x,y)),h=norm(minus(e(x),e(y)))**2/2;
 assert(h<=delta*delta/2+1e-11&&Math.abs(h-delta*delta/2)<=2*M*M*delta*delta+1e-12,"exact radial temporal error");
 const ell=norm(q.reduce((a,z)=>a.map((y,j)=>y+z[j]),[0,0,0])),a0=Math.max(...q.map(norm));
 const s=1-q.map(e).reduce(qmul,[1,0,0,0])[0];
 assert(Math.abs(s-ell*ell/2)<=64*(ell*a0*a0+a0**4)+1e-12,"compact mixed face remainder");
}
console.log("2048 compact temporal/tangential error pairs passed");
