import assert from "node:assert/strict";
export function verify(assert) {
 const cache=new Map();
 function ratios(b){
  if(cache.has(b))return cache.get(b);
  const M=Math.ceil(8*b)+400,a=new Float64Array(M+2);
  for(let i=M;i>=0;i--)a[i]=b/(2*(i+1)+b*a[i+1]);
  cache.set(b,a);return a;
 }
 const N=14, ch=x=>{const q=[1,x];for(let n=2;n<=N;n++)q.push(x*q.at(-1)-q.at(-2));return q;};
 const kappa=4, groups=[[kappa,15],[7,14]],L=groups.reduce((s,[k,f])=>s+f/k,0);
 let cur=1;const W=[cur],S=[0],g=k=>{const r=ratios(kappa);let a=0;for(let m=1;m<=k;m++)a+=kappa*kappa*(1/r[m]-r[m]-(2*m+1)/kappa);return a;};
 for(let n=1;n<=N;n++){
  cur*=Math.exp(groups.reduce((s,[k,f])=>s+f*Math.log(ratios(k)[n]),0));W.push(cur);S.push(cur*g(n));
 }
 const tail=(R,a,b,c)=>R.reduce((sum,u,n)=>n?sum+u*a[n]*b[n]*c[n]/(n+1):sum,0);
 const H=(B,M)=>{
  const a=[];
  for(let i=1;i<=M;i++){const th=Math.PI*i/(M+1),x=2*Math.cos(th),h=2*Math.sin(th)**2/(M+1)*Math.exp(B*(x/2-1));a.push({x,h,v:ch(x)});}
  const z=a.reduce((s,a)=>s+a.h,0);return a.map(a=>({...a,h:a.h/z}));
 };
 const ends=H(0,28),w=W[1];let meanErr=0, pairSource=0, mixed=0, centered=0;
 for(const a of ends)for(const b of ends){
  let mass=0,mark=0;
  for(const c of ends){
   const e=tail(S,a.v,b.v,c.v),p=a.h*b.h*c.h;
   mass+=c.h*(1+tail(W,a.v,b.v,c.v));mark+=c.h*e;
   mixed+=p*a.x*b.x*c.x*tail(W,a.v,b.v,c.v);
   centered+=p*a.x*b.x*c.x*e;
  }
  meanErr=Math.max(meanErr,Math.abs(mass-1));
  pairSource=Math.max(pairSource,Math.abs(mark));
 }
 assert(meanErr<4e-15&&pairSource<3e-18);
 assert(Math.abs(mixed/(w/2)-1)<2e-12);
 assert(Math.abs(centered/(S[1]/2)-1)<2e-12);
 const conditional=[];
 for(const z of [-2,-.8,0,.25,1.4,2]){
  const c=ch(z);let x=0,y=0;
  for(const a of ends)for(const b of ends){
   const p=a.h*b.h*tail(W,a.v,b.v,c);
   x+=p*a.x*b.x;y+=p*a.v[2]*b.v[2];
  }
  assert(Math.abs(x-w*z/2)<1e-16);
  assert(Math.abs(y-W[2]*c[2]/3)<1e-16);
  conditional.push({z,fundamental:x,even:y});
 }
 let boxes=0,minRatio=Infinity,maxRatio=-Infinity;
 for(const x of [-2,-1.2,-.1,.75])for(const y of [-1.9,-.63,.21])for(const z of [-1.6,-1.25,.31,1]){
  const delta=[.7,.83,.79];const a=[ch(x),ch(x+delta[0])],b=[ch(y),ch(y+delta[1])],c=[ch(z),ch(z+delta[2])];
  let f=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)f+=(i+j+k)%2?Math.log1p(tail(W,a[i],b[j],c[k])):-Math.log1p(tail(W,a[i],b[j],c[k]));
  const ratio=f/(delta[0]*delta[1]*delta[2]*w/2);
  assert(Math.abs(ratio-1)<45*Math.exp(-Math.asinh(1.5)*L));
  minRatio=Math.min(minRatio,ratio);maxRatio=Math.max(maxRatio,ratio);boxes++;
 }
 function cap(B){
  const h=H(B,96),m=h.reduce((s,a)=>s+a.h*a.x,0),v=h.reduce((s,a)=>s+a.h*(a.x-m)**2,0);
  let full=0;
  for(const a of ends)for(const b of ends)for(const c of h)full+=a.h*b.h*c.h*a.x*b.x*tail(W,a.v,b.v,c.v);
  assert(Math.abs(full-w*m/2)<2e-15);
  if(B>0)assert(Math.abs(full-w*ratios(B)[1])<2e-15);
  return [full,v];
 }
 const delta=.001;
 assert(Math.abs((cap(delta)[0]-cap(-delta)[0])/(2*delta)/(w/4)-1)<1e-6);
 const caps=[0,1,12,60,125].map(b=>({b,cov:cap(b)[0],var:cap(b)[1]}));
 return {L,w,meanErr,pairSource,mixed,centered,conditional,boxes,minRatio,maxRatio,caps};
}
console.log(JSON.stringify(verify(assert),null,2));
