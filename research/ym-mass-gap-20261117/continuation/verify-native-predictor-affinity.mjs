// Independently verify the posterior pair identity and SU(2) final-noise affinity.
const ok=(v,s)=>{if(!v)throw Error(s)};
const close=(a,b,eps=2e-11)=>Math.abs(a-b)<=eps*(1+Math.abs(a)+Math.abs(b));
let seed=219;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const normalize=a=>{const z=a.reduce((s,x)=>s+x,0);return a.map(x=>x/z)};
let pair=0,loss=0,quad=0,diff=0,products=0,rare=0;
for(let k=0;k<622;k++){
 const n=2+rnd(6),m=2+rnd(7),p=normalize(Array.from({length:n},()=>1+rnd(80)));
 const q=p.map(()=>normalize(Array.from({length:m},()=>1+rnd(20))));
 const f=p.map(()=>rnd(21)-10);
 const avg=f.reduce((s,v,i)=>s+v*p[i],0),variance=f.reduce((s,v,i)=>s+(v-avg)**2*p[i],0);
 const r=Array.from({length:m},(_,j)=>p.reduce((s,w,i)=>s+w*q[i][j],0));
 const u=r.map((z,j)=>p.reduce((s,w,i)=>s+w*q[i][j]*f[i],0)/z);
 const mean=u.reduce((s,x,j)=>s+r[j]*(x-avg)**2,0);
 let lost=0, paid=0,budget=0;
 for(let i=0;i<n;i++)for(let l=0;l<n;l++){
  const A=q[i].reduce((s,x,j)=>s+Math.sqrt(x*q[l][j]),0);
  const posterior=q[i].reduce((s,x,j)=>s+x*q[l][j]/r[j],0);
  ok(posterior+2e-13>=A*A,"weighted Cauchy for posterior replicas");pair++;
  const d=.5*p[i]*p[l]*(f[i]-f[l])**2;
  lost+=d*posterior;paid+=d*A*A;budget+=d*(1-A*A);
 }
 ok(close(variance,mean+lost)&&close(variance,paid+budget)&&mean<=budget+1e-10,"direct variance vs replica budget");loss++;
}
function sf(x){
 let t=1,z=1,dx=0;
 for(let j=1;j<400;j++){
  t*=x*x/(4*j*(j+1));z+=t;dx+=2*j*t;
  if(j>x&&t<z*1e-18)break;
 }
 return [Math.log(z),x?dx/(x*z):0];
}
function spherical(x){
 let z=0;
 for(let j=1;j<4096;j++){
  const u=Math.PI*j/4096;z+=Math.exp(x*(Math.cos(u)-1))*Math.sin(u)**2;
 }
 return x+Math.log(2*z/4096);
}
for(const x of [0,.03,.08,.2,.5,1,2,4,8,16,32,48,64,80])for(const t of [0,.003,.125,.25,.5,.75,.98,.9999,1]){
 const [a,m]=sf(x);const b=sf(x*t)[0],g=spherical(x*t)-spherical(x);
 ok(close(b-a,g),"independent S3 tilted normalization");quad++;
 const c=4*(1-t*t),drop=Math.max(0,1-Math.exp(2*(b-a)));
 ok(m<=Math.min(x/4,1)+1e-12&&drop<=Math.min(1,x*m*c/2)+2e-13,"strict exact exponent envelope");
 diff++;
 for(const n of [1,2,7,30,100]){
  const e=-Math.expm1(2*n*(b-a));const v=-Math.expm1(-x*m*n*c/2);
  ok(e<=v+3e-12&&e>=-1e-12,"tensor affinity, no irrelevant links factor");products++;
 }
}
// Rare normalized marks: the amount of unweighted unequal pairs can vanish
// while the weighted drop target stays bounded away from zero.
for(const d of [3,4,5,6,7,8,9,10,11,12,13,14,15]){
 const p=2**(-d),F1=(1-p)/Math.sqrt(p*(1-p)),F0=-p/Math.sqrt(p*(1-p));
 const mixed=2*p*(1-p);const w=.5*mixed*(F1-F0)**2;
 ok(close(w,1)&&mixed<.25,"rare pairs carry the entire normalized variance");
 rare++;
}
console.log(JSON.stringify({pair,loss,quad,diff,products,rare}));