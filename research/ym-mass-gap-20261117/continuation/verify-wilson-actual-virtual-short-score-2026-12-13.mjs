const ck=(x,m)=>{if(!x)throw Error(m)},pi=Math.PI,C=Math.sqrt(pi)/4;
function imageLog(s,t){
 if(t<=0){
  let v=1;for(let j=1;j<=7;j++){const d=2*pi*j;v+=2*(1-d*d/(2*s))*Math.exp(-d*d/(4*s));}
  return s+Math.log(C)-1.5*Math.log(s)+Math.log(v);
 }
 if(t>=pi){
  let v=0;for(let j=0;j<=7;j++){const d=(2*j+1)*pi;v+=2*(d*d/(2*s)-1)*Math.exp(-(d*d-pi*pi)/(4*s));}
  return s+Math.log(C)-1.5*Math.log(s)-pi*pi/(4*s)+Math.log(v);
 }
 const u=pi-t;let z=0;
 for(let j=0;j<=7;j++){
  const L=(2*j+1)*pi,d=L-u;
  const R=Math.log1p(2*u/d)-L*u/s;
  z+=d*Math.exp(-(d*d-t*t)/(4*s))*(-Math.expm1(R));
 }
 ck(z>0,"positive image pair");
 return s+Math.log(C)-1.5*Math.log(s)-t*t/(4*s)+Math.log(z)-Math.log(t>pi/2?Math.sin(u):Math.sin(t));
}
function direct(s,t){
 let z=0;
 for(let j=1;j<=140;j++){
  const v=t===0?j:t===pi?(j%2?j:-j):Math.sin(j*t)/Math.sin(t);
  z+=j*Math.exp(-s*(j*j-1))*v;
 }
 return z;
}

const mu=x=>2/pi*Math.sin(x)**2;
function sim(f,a,b,n){
 if(a===b)return 0;const h=(b-a)/n;let s=f(a)+f(b);
 for(let j=1;j<n;j++)s+=(j%2?4:2)*f(a+j*h);
 return h*s/3;
}
const char=(j,x)=>x===0?j+1:x===pi?(j%2?-j-1:j+1):Math.sin((j+1)*x)/Math.sin(x);
const eig=j=>j===0?1/48:-1/(8*(2*j+1)*(2*j+3));
const U=(a,b)=>1/16-pi/(128*Math.cos(Math.min(a,b)/2)*Math.sin(Math.max(a,b)/2));
const uc=(8-pi)/128;
let green=0,angular=0,endpoints=0,ratios=[];
for(const x of [.23,.61,1.07,2.11,2.83])for(let j=0;j<=12;j++){
 const f=t=>U(x,t)*char(j,t)*mu(t);
 const z=sim(f,0,x,2400)+sim(f,x,pi,2400);
 ck(Math.abs(z-eig(j)*char(j,x))<3e-12,"original Haar Green inversion");green++;
}
const d=(x,y,t)=>Math.acos(Math.max(-1,Math.min(1,Math.cos(x)*Math.cos(y)+t*Math.sin(x)*Math.sin(y))));
const classAt=(s,x,y)=>Array.from({length:150},(_,j)=>Math.exp(-s*j*(j+2))*char(j,x)*char(j,y)).reduce((a,b)=>a+b,0);
const zz=(s,x,y)=>Array.from({length:260},(_,j)=>eig(j)*Math.exp(-s*j*(j+2))*char(j,x)*char(j,y)).reduce((a,b)=>a+b,0);
for(const s of [.18,.27,.41])for(const x of [0,.4,1.7,pi])for(const y of [.22,1.1,pi]){
 const u=sim(t=>Math.exp(imageLog(s,d(x,y,t))),-1,1,1200)/2,v=classAt(s,x,y);
 ck(Math.abs(u-v)<4e-10*Math.max(1,v),"orbital averaging vs class heat");angular++;
}
const mod=(s,a,b)=>sim(t=>{
 const delta=d(s*a,pi-s*b,t);
 return Math.exp(imageLog(s,delta)+2.5*Math.log(s)+pi*pi/(4*s));
},-1,1,800)/2;
const L=v=>v===0?pi*pi:2*pi*Math.sinh(pi*v/2)/v;
const limit=(a,b)=>C*sim(t=>L(Math.sqrt(Math.max(0,a*a+b*b+2*t*a*b))),-1,1,800)/2;
for(const s of [.016,.008,.004,.002])for(const a of [0,.5,1.4])for(const b of [0,.6,1.2]){
 const zz0=zz(s,s*a,pi-s*b),v=mod(s,a,b),w=limit(a,b);
 ck(zz0>0&&Math.abs(zz0/uc-1)<.017,"nonzero actual virtual mark at separated ends");
 ck(Math.abs(v/w-1)<.06,"opaque cut-locus orbital scaling");
 endpoints++;if(a===.5&&b===.6)ratios.push([s,zz0/uc,v/w]);
}
ck(Math.abs(U(0,pi)-uc)<1e-14&&uc>0,"positive rare-corner kernel");
console.log(JSON.stringify({green,angular,endpoints,uc,ratios}));
