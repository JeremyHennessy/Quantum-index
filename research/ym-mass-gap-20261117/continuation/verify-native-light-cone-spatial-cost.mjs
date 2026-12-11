// Floating-point corroboration of radial geometry and scale, not Wilson simulation.
const pi=Math.PI, ck=(b,m)=>{if(!b)throw Error(m)};
function int(f,a,b,n){
 const h=(b-a)/n;let s=f(a)+f(b);
 for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);
 return s*h/3;
}
const w=q=>Math.max(0,1-(q-2)**2)**8;
function g(s){return [int(q=>w(q)*Math.cos(q*s),1,3,256),int(q=>w(q)*Math.sin(q*s),1,3,256)]}
function radial(t,r){
 const a=g(r-t),b=g(-r-t);
 return [(a[1]-b[1])/(2*r),(b[0]-a[0])/(2*r)];
}
const pow=(x,p)=>x.reduce((a,v)=>a+v*v,0)**(p/2);
let angular=0, front=0, spatial=0, smoothing=0;
for(const t of [0,1,4,11,16])for(const r of [.025,.5,2,7,15]){
 const im=int(q=>-w(q)*q*Math.sin(q*t)*int(z=>Math.cos(q*r*z)/2,-1,1,128),1,3,128);
 const re=int(q=>w(q)*q*Math.cos(q*t)*int(z=>Math.cos(q*r*z)/2,-1,1,128),1,3,128);
 const [a,b]=radial(t,r);ck(Math.hypot(a-re,b-im)<2e-5,"angular identity");angular++;
}
let old;
for(const t of [16,32,64,128]){
 const budgets=[1,2,4].map(p=>int(r=>r*r*pow(radial(t,r),p),t-12,t+12,360)**(1/p)/t**(2/p-1));
 ck(budgets.every(x=>x>0),"nonzero front");
 if(old)ck(budgets.every((x,i)=>Math.abs(x/old[i]-1)<.15),"front norm scaling");
 old=budgets;front++;
}
const F=x=>x<.125||x>1.375?0:(2-2*Math.cos(x))*Math.sin(pi*(x-.125)/1.25)**8;
function S(delta,s){
 return int(x=>(2-delta*x)*F(x)*Math.sin((2/delta-x)*s),.125,1.375,128);
}
let past;
for(const d of [1/16,1/32,1/64,1/128,1/256]){
 // Integral on r ∈ [.20/d,.80/d]; retains the fast phase.
 const scaled=int(s=>s*Math.abs(S(d,s)),.20,.80,2**Math.ceil(Math.log2(20/d)));
 ck(scaled>.01,"inverse width lower");
 if(past)ck(Math.abs(scaled/past-1)<.31,"bounded spatial scaling");
 past=scaled;spatial++;
}
const step=x=>x<=0?0:x>=1?1:x*x*x*(10-15*x+6*x*x);
const bump=x=>step((x-.125)/.25)*step((1.375-x)/.25);
for(const n of [2,4,8,16,32]){
 const h=x=>int(z=>Math.exp(-z*z/2)/Math.sqrt(2*pi)*bump(x-z/(16*Math.sqrt(n))),-10,10,1024);
 for(const x of [.5,.75,1])ck(h(x)>1-8*Math.exp(-2*n)-1e-7,"plateau");
 for(const x of [-1,0,1/16,1.5,2])ck(h(x)<3*Math.exp(-n/2)+1e-7,"leakage");
 smoothing+=8;
}
console.log(JSON.stringify({angular,front,spatial,smoothing,scaledAnnularLowerFixture:past}));
