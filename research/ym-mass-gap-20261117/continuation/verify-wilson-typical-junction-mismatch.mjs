import assert from 'node:assert/strict';
const pi=Math.PI, clamp=x=>Math.min(1,Math.max(-1,x)), ok=(x,m)=>assert.ok(x,m);
let seed=61923;
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);
const norm=a=>Math.sqrt(dot(a,a)), sc=(a,c)=>a.map(x=>x*c), add=(a,b)=>a.map((x,i)=>x+b[i]);
const lin=(a,b)=>norm(add(a,sc(b,-1)))**2, unit=a=>sc(a,1/norm(a)), vec=()=>unit(Array.from({length:4},()=>rnd()*2-1));
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const theta=a=>Math.acos(clamp(a[0])), dist=(a,b)=>Math.acos(clamp(dot(a,b)));
let chord=0, frames=0, angleTips=0, capTests=0, logbook=0, comparison=0, binary=0;
for(let i=0;i<14000;i++){
 const x=vec(),y=vec(), A=vec(),B=vec(),E=vec(),G=vec();
 const vect=(a,b,v)=>mul(mul(a,v),b), u=vect(A,B,y),v=vect(E,G,y);
 const remA=mul(E,inv(A)),remB=mul(inv(B),G);
 const q=vect(remA,remB,u);
 ok(lin(q,v)<1e-20,'relative rotation order');frames++;
 const d=Math.abs(theta(remA)-theta(remB)), ch=lin(u,v), base=.5*lin(x,u)+.1*lin(x,v);
 ok(base+1e-11>=ch/12&&ch+1e-11>=4*Math.sin(d/2)**2&&base+1e-11>=d*d/(3*pi*pi),'compact lower');chord++;
}
for(let i=0;i<14000;i++){
 const a=rnd()*pi,b=rnd()*pi,r=(.00001+rnd()*(pi/16-.00001)),d=rnd()*pi/16;
 let v=a;
 if(Math.abs(a-b)<d+r)v=b>=pi/2?b-d-2*r:b+d+2*r;
 ok(Math.abs(v-a)<=2*d+3*r+1e-13,'center displacement');
 ok(v>=0&&v<=pi && Math.abs(v-b)+1e-13>=d+r,'cap center');
 const im=unit([0,rnd(),rnd(),-rnd()]), meridian=t=>add([Math.cos(t),0,0,0],sc(im,Math.sin(t)));
 const a4=meridian(a),v4=meridian(v), x=vec(), y=unit(add(x,sc(v4,-dot(x,v4)))), t=r*rnd();
 const z=add(sc(v4,Math.cos(t)),sc(y,Math.sin(t)));
 ok(Math.abs(theta(z)-b)+1e-12>=d&&dist(a4,z)<=2*d+4*r+1e-11,'whole cap');
 angleTips++;capTests++;
}
// Exact finite-horizon arithmetic with state-dependent event probabilities in [2/10,9/10].
// Integer-valued numerator over 10^n for event probabilities, and 2^n for xi^sum.
for(let n=1;n<=15;n++){
 const p=2n,xiNumer=1n,xiDenom=2n,step=10n;
 for(let fixture=0;fixture<19;fixture++){
  let table=new Map([[0,1n]]);
  for(let k=0;k<n;k++){
   let next=new Map();
   for(const [s,z] of table){
    const a=BigInt(2+(17*s+13*k+fixture)%8);
    next.set(s,(next.get(s)||0n)+z*(step-a)*xiDenom);
    next.set(s+1,(next.get(s+1)||0n)+z*a*xiNumer);
   }
   table=next;
  }
  const nsum=[...table.values()].reduce((a,b)=>a+b,0n);
  ok(nsum<=(step*xiDenom-p*(xiDenom-xiNumer))**BigInt(n),'dependent event tower');binary++;
 }
}
for(const n of [2,3,16,127,1000])for(const t of [.001,.1,1,5]){
 const exact=-((n-1)/2)*Math.log1p(2*t);
 ok(Number.isFinite(exact)&&exact<0,'massless returned Gaussian scale');comparison++;
}
console.log(JSON.stringify({chord,frames,angleTips,capTests,binary,comparison}));
