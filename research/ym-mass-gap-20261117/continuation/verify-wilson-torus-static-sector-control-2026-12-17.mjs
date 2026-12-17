import assert from 'node:assert/strict';
const add=(a,b)=>{const c=Math.max(a,b);return c+Math.log(Math.exp(a-c)+Math.exp(b-c));};
function logI(B,n){
 let t=n*Math.log(B/2);for(let k=1;k<=n;k++)t-=Math.log(k);
 let l=t;
 for(let k=1;k<4000;k++){t+=2*Math.log(B/2)-Math.log(k)-Math.log(k+n);l=add(l,t);if(k>B/2+10&&t<l-43)break;}
 return l;
}
function law(B,F,N=56){
 const i=Array.from({length:N+2},(_,n)=>logI(B,n));
 const z=Array.from({length:N},(_,n)=>{
  const v=n+1, log=F*(i[v]-i[1]);
  const m=B*B*(Math.exp(i[v+1]-i[v])-Math.exp(i[2]-i[1])+n/B);
  return [Math.exp(log),m];
 });
 return z;
}
function mean(z){const W=z.reduce((a,[w])=>a+w,0),m=z.reduce((a,[w,x])=>a+w*x,0)/W;return [m,z.reduce((a,[w,x])=>a+w*(x-m)**2,0)/W];}
function quad(B,nu,L=256) {
 let s=0;
 for(let j=1;j<=L;j++){const t=Math.PI*j/(L+1);s+=2/(L+1)*Math.exp(B*(Math.cos(t)-1))*Math.sin(t)*Math.sin(nu*t)/nu;}
 return s;
}
let checks=0;const examples=[];
for(const B of [5,8,12,16,32,64,128,256,512])for(let n=1;n<=38;n++){
 const r=Math.exp(logI(B,n+1)-logI(B,n)),root=Math.exp(-Math.asinh((n+.5)/B));
 assert(r<=root+1e-11);checks++;
 const ms=law(B,B).at(n)?.[1];
 assert(ms>0&&ms<1.9*n*(n+2));checks++;
 if(n<=10){const c=quad(B,n+1),lp=logI(B,n+1)+Math.log(2/B)-B;
  assert(Math.abs(c-Math.exp(lp))<3e-13);checks++;
 }
}
for(const t of [.125,.25,.5,1,2,4]){
 const limit=mean(Array.from({length:56},(_,n)=>[Math.exp(-t*n*(n+2)/2),n*(n+2)/2]))[1];
 for(const B of [64,128,256,512]){
  const got=mean(law(B,Math.round(t*B)))[1];
  assert(got>0 && Math.abs(got/limit-1)<11/B);checks++;
  if(B===512)examples.push([t,got,limit]);
 }
}
for(const B of [6,9,12]){
 const F=B, l=law(B,F), Z=l.reduce((v,[w])=>v+w,0);
 const shift=(n,x)=>logI(B+x,n+1)-logI(B+x,1)-logI(B,n+1)+logI(B,1);
 const tilted=(x,y)=>Math.log(l.reduce((a,[w],n)=>a+w*Math.exp(shift(n,x)+shift(n,y)),0)/Z);
 const h=.02,fd=(tilted(h,h)-tilted(-h,h)-tilted(h,-h)+tilted(-h,-h))/(4*h*h);
 assert(Math.abs(fd*B**4/mean(l)[1]-1)<.006);checks++;
}
console.log(JSON.stringify({checks,examples}));
