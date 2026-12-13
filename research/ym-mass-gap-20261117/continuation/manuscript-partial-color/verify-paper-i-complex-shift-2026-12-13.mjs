const need=(q,m)=>{if(!q)throw Error(m)};
const close=(a,b,t=2e-11)=>Math.abs(a-b)<t;
const logcosh=x=>Math.abs(x)+Math.log1p(Math.exp(-2*Math.abs(x)))-Math.log(2);
const logsum=a=>{const m=Math.max(...a);return m+Math.log(a.reduce((s,v)=>s+Math.exp(v-m),0));};
let gain=0,quad=0,faces=0,opt=0,wcounts=0;
for(let n=0;n<=80;n++)for(const t of [0,.001,.03,.2,1,4,12]){
 const weights=Array.from({length:n+1},(_,i)=>-n+2*i), l=logsum(weights.map(x=>t*x))-Math.log(n+1);
 const variance=weights.reduce((s,w)=>s+w*w,0)/(n+1);
 need(close(variance,n*(n+2)/3,1e-10),"exact SU2 averaged Casimir");
 need(l+2e-12>=logcosh(t*Math.sqrt(variance)),"normalized trace cosh gain with no rank loss");gain++;
}
// U(1) actual simultaneous shifted shared face, with the unshifted spectator phase kept.
function coeff(beta,n,m,x,y){
 const T=192;let re=0,im=0;
 for(let k=0;k<T;k++){
  const th=2*Math.PI*k/T, w=Math.exp(beta*(Math.cos(th)*Math.cosh(x-y)-1)+n*x+m*y), phi=-n*th-beta*Math.sin(th)*Math.sinh(x-y);
  re+=w*Math.cos(phi);im+=w*Math.sin(phi);
 }
 return [re/T,im/T];
}
for(const b of [.3,1,4,12])for(const n of [0,1,3,7,11])for(const [t,s] of [[.2,.07],[.07,.36],[.3,.3],[.06,.41]]){
 const ref=coeff(b,n,-n,0,0);
 for(const a of [-1,1])for(const d of [-1,1]){
  const f=coeff(b,n,-n,a*t,d*s);
  need(close(ref[0],f[0])&&close(ref[1],f[1]),"unchanged shared-face coefficient, actual signs");quad++;
 }
}
const plus=([x,y],[a,b])=>[x+a,y+b],times=([x,y],[a,b])=>[x*a-y*b,x*b+y*a],opp=([x,y])=>[-x,-y];
const sg=(x,s)=>s?[x,0]:[0,x];
const Qmul=(u,v)=>[[[0,0,1],[1,1,-1],[2,2,-1],[3,3,-1]],[[0,1,1],[1,0,1],[2,3,1],[3,2,-1]],[[0,2,1],[1,3,-1],[2,0,1],[3,1,1]],[[0,3,1],[1,2,1],[2,1,-1],[3,0,1]]].map(L=>L.reduce((s,[i,j,z])=>plus(s,z===1?times(u[i],v[j]):opp(times(u[i],v[j]))),[0,0]));
const qr=(a,t)=>[sg(Math.cos(t),true),...Array.from({length:3},(_,i)=>sg(i===a?Math.sin(t):0,true))];
const im=(a,t)=>[sg(Math.cosh(t),true),...Array.from({length:3},(_,i)=>sg(i===a?Math.sinh(t):0,false))];
const id=qr(0,0),word=(A)=>A.reduce(Qmul,id),r=[qr(0,.5),qr(1,.7),qr(2,-.4),qr(1,1.1)];
need(Math.abs(word([r[0],r[1],r[2]])[0][0]-word([r[1],r[0],r[2]])[0][0])>.01,"actually noncommuting word");
for(const t of [0,.003,.07,.2,1,2.2])for(const s of [0,.02,.14,.6,2])for(const k of [0,1,2])for(const u of [-1,1]){
 const raw=word([r[0],r[1],r[2],r[3]])[0][0],y=word([r[0],im(k,t),r[1],im((k+1)%3,u*s),r[2],im(k,-t),r[3]])[0][0];
 const A=[2*t,s],z=2*t+s,jensen=A.reduce((p,x)=>p+(Math.cosh(2*x)-1)/2,0);
 need(Math.abs(y-raw)<=Math.cosh(z)-1+1e-10,"real Taylor parity on a repeated inverse noncommuting face");
 need(Math.cosh(z)-1<=jensen+1e-10,"per-incident-coordinate growth"); faces++;
}
const rate=(r,b)=>r*Math.log1p(r/b);
for(const b of [1,2,7,20,64,1e3,1e6])for(const x of [.0001,.001,.04,.2,.5,1,2,10,100,10000]){
 const r=b*x,o=b*(x*Math.asinh(x)-Math.hypot(1,x)+1);
 need(o>=.3*rate(r,b)&&o<=2*rate(r,b),"single Legendre cost in moderate and far regimes");opt++;
}
for(const b of [1,2,4,16,64,256,1024])for(const r of [0,1,Math.sqrt(b),2*Math.sqrt(b),b,2*b]){
 let t=0,all=0;
 for(let n=0;n<=Math.max(300,Math.ceil(40*Math.sqrt(b)+2*r));n++){
  const rho=Math.sqrt(n*(n+2)),v=(n+1)**2*Math.exp(-.37*rate(rho,b));all+=v;
  if(rho>r)t+=v;
 }
 need(all<=15*b**1.5&&t<=32*b**1.5*Math.exp(-.185*rate(r,b)),"dimension-squared sum and tail split");wcounts++;
}
console.log(JSON.stringify({compact_casimir_gain:gain,shared_contour_signs:quad,noncommuting_face_controls:faces,scalar_rate_tests:opt,compact_Weyl_checks:wcounts}));
