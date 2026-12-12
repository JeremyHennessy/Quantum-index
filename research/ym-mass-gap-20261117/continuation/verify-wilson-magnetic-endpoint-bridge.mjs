// Exact parameter and numerical quaternion checks; no Wilson simulation.
const ok=(c,m)=>{if(!c)throw Error(m)};
const I=[1,0,0,0],inv=a=>[a[0],-a[1],-a[2],-a[3]],m=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
let seed=23117;const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const q=()=>{const x=Array.from({length:4},()=>rnd()*2-1),r=Math.hypot(...x);return x.map(v=>v/r)};
const dot=(x,y)=>x.reduce((a,b,j)=>a+b*y[j],0),d=(x,y)=>Math.acos(Math.max(-1,Math.min(1,dot(x,y))));
const h=xs=>1-xs.reduce(m,I)[0];
let geom=0,gauge=0,env=0,period=0,trace=0;
for(let i=0;i<2400;i++){
 const u=Array.from({length:4},q), v=i%2===0?u.map((x,j)=>j!==0?x:q()):Array.from({length:4},q);
 const motions=u.reduce((sum,x,j)=>sum+d(x,v[j])**2,0);
 ok(h(u)<=2*h(v)+4*motions+1e-12,"endpoint chord");
 const left=q(),right=q(),act=x=>m(m(left,x),inv(right));
 for(let j=0;j<4;j++){ok(Math.abs(dot(act(u[j]),act(v[j]))-dot(u[j],v[j]))<4e-15,"aligned scalar product");gauge++}
 geom++;
}
for(const b of [2,3,5,32,300,1e4])for(const fraction of [1e-8,0.01,0.125,0.25,0.5,0.999,1]){
 const tau=fraction/b;ok(tau<=1/b&&2*tau<=1,"heat window");
 for(const x of [0,1e-6,0.0001,0.002,1.01,3.05,Math.PI-1e-8,Math.PI]){
  const logratio=Math.log(2**1.5*(2*tau+Math.PI-x)/(tau+Math.PI-x))+(b/16-1/(8*tau))*x*x;
  ok(logratio<=Math.log(2**2.5)+1e-10,"antipodal heat comparison");env++;
 }
}
for(const ratio of [4,4.05,7.9999,8,15.9999,16,31,64,97,1024]){
 const t=ratio/2**Math.floor(Math.log2(ratio));
 for(const s of [0,0.01,.2,.5,.7,.9,1].map(q=>q*t)){ok(ratio-s>=2,"remaining heat");period++}
}
for(let i=0;i<1000;i++){
 const [a,b,c,e]=Array.from({length:4},()=>2*rnd()-1),r1=rnd(),r2=rnd(),theta=6*rnd();
 const x=a*a+c*c,z=b*b+e*e,y=a*b+c*e,C=Math.cos(theta),S=Math.sin(theta);
 const tr=x*(r1*C*C+r2*S*S)+z*(r1*S*S+r2*C*C)+2*y*(r1-r2)*C*S;
 ok(-1e-12<=tr&&tr<=x+z+1e-12,"positive trace and kinetic contraction");trace++;
}
console.log(JSON.stringify({quaternionEndpointInequalities:geom,alignedGaugeDistances:gauge,sharpHeatEnvelopeChecks:env,periodChecks:period,positiveTraceContractions:trace}));
