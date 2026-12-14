// Exact rational polynomial certificate, moment-null adversary and true Gibbs realization.
const ok=(c,m)=>{if(!c)throw Error(m)};
const abs=x=>x<0n?-x:x;
function gcd(a,b){for(a=abs(a),b=abs(b);b;[a,b]=[b,a%b]);return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=([a,b],[c,d])=>R(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>R(a*c,b*d),div=([a,b],[c,d])=>R(a*d,b*c), sub=(a,b)=>add(a,neg(b));
const eq=(a,b)=>sub(a,b)[0]===0n, ge=(a,b)=>sub(a,b)[0]>=0n, sq=x=>mul(x,x), N=([a,b])=>Number(a)/Number(b), Z=R(0), O=R(1), D2=R(2);
function T(n,x){let a=O,b=x;if(n===0)return a;for(let i=2;i<=n;i++)[a,b]=[b,sub(mul(mul(D2,x),b),a)];return b;}
const ap=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]??Z,b[i]??Z));
const sp=(c,a)=>a.map(x=>mul(c,x));
function cp(a,b){const o=Array.from({length:a.length+b.length-1},()=>Z);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){const u=div(mul(a[i],b[j]),D2);o[i+j]=add(o[i+j],u);o[Math.abs(i-j)]=add(o[Math.abs(i-j)],u);}return o;}
function Tc(n,P){let a=[O],b=P;if(!n)return a;for(let j=2;j<=n;j++)[a,b]=[b,ap(sp(D2,cp(P,b)),sp(R(-1),a))];return b;}
const evalc=(a,x)=>a.reduce((s,c,i)=>add(s,mul(c,T(i,x))),Z);
const lo=R(2),hi=R(3),u=R(5,2),radius=R(1,2),wide=O,cut=R(6),D=R(49,4),den=sub(D,sq(wide));
const y=x=>div(sub(add(D,sq(wide)),mul(D2,sq(sub(x,u)))),den);
const x_u=[neg(u),O], yz=sp(div(O,den),ap([add(D,sq(wide))],sp(R(-2),cp(x_u,x_u))));
const y0=y(hi);
let polys=0,major=0, stop=0;
for(let n=1;n<=7;n++){
 const P=cp(sp(div(O,T(n,y0)),Tc(n,yz)),[R(-1),O]), Q=cp(P,P);
 ok(Q.length===4*n+3,"degree");ok(eq(evalc(Q,O),Z),"plateau");
 const A=Q.reduce((s,c)=>add(s,R(abs(c[0]),c[1])),Z);
 ok(ge(A,evalc(Q,R(-1))),"coefficient conditioning");
 const S=sq(div(sub(cut,O),T(n,y0)));
 for(let j=5;j<=30;j++){
   const x=R(j,5),p=mul(sub(x,O),div(T(n,y(x)),T(n,y0)));
   ok(eq(evalc(Q,x),sq(p)),"independent Chebyshev product moment evaluation");polys++;
   if(ge(x,lo)&&ge(hi,x)){ok(ge(sq(p),O),"band majorization");major++;}
   if(ge(sq(sub(x,u)),sq(wide))&&ge(cut,x)){ok(ge(S,sq(p)),"stop envelope");stop++;}
 }
}
let momentEqual=0, sparse=0;
for(let d=1;d<=22;d++)for(let a=1;a<=3;a++){
 const xx=Array.from({length:d+2},(_,i)=>BigInt(2+i+i*i*a));
 const den=xx.map((x,i)=>xx.reduce((v,y,j)=>i===j?v:v*(x-y),1n));
 const product=den.reduce((v,b)=>v*abs(b),1n), ww=den.map(e=>product/e);
 ok(ww.every((w,i)=>i===0||w*ww[i-1]<0n),"opposite signs");
 let spp=0n,spm=0n;
 for(let i=0;i<ww.length;i++){if(ww[i]>0n)spp+=ww[i];else spm-=ww[i];}
 ok(spp===spm&&ww[0]!==0n,"positivity and least atom");
 for(let j=0;j<=d;j++){
  const m=xx.reduce((s,x,i)=>s+ww[i]*T(j,R(x))[0],0n);
  ok(m===0n,"all exact discrete lag samples");momentEqual++;
 }
 sparse++;
}
let gibbs=0, price=0;
for(const B of [2,4,6,8])for(const t of [.07,.09,.12])for(const near of [.0003,.02,.11]){
 const x=[Math.cosh(t*(1+near)),Math.cosh(t*2),Math.cosh(t*3),Math.cosh(t*4),Math.cosh(t*5)];
 const w=x.map((v,i)=>1/x.reduce((r,y,j)=>i===j?r:r*(v-y),1));
 const n=w.reduce((s,z)=>s+Math.abs(z),0), freqs=x.map(z=>Math.acosh(z)/t);
 const M=2, ZB=1+freqs.reduce((acc,f)=>acc+Math.exp(-B*M)+Math.exp(-B*(M+f)),0);
 for(let j=0;j<=3;j++){
  const exact=[0,0];
  for(let i=0;i<x.length;i++){
   const weight=Math.abs(w[i])/n, amp=Math.sqrt(.5*weight*ZB*Math.exp(B*(M+freqs[i]/2)));
   exact[+(w[i]<0)]+=amp**2/ZB*(Math.exp(-(B/2-j*t)*M-(B/2+j*t)*(M+freqs[i]))+
    Math.exp(-(B/2+j*t)*M-(B/2-j*t)*(M+freqs[i])));
  }
  ok(Math.abs(exact[0]-exact[1])<1e-11,"actual two-leg Gibbs realization");gibbs++;
 }
 for(let m=1;m<=4;m++){
  const xx=[1,1.05,1.1,1.45,1.75].map(w=>Math.cosh(t*w));
  const c=(xx[1]+xx[2])/2, r=(xx[2]-xx[1])/2, Rr=2*r;
  const Dc=Math.max((1-c)**2,(xx.at(-1)-c)**2), f=z=>(Dc+Rr*Rr-2*(z-c)**2)/(Dc-Rr*Rr);
  const p=z=>(z-1)/(xx[1]-1)*N(T(m,R(Math.round(f(z)*1e7),1e7)))/N(T(m,R(Math.round(f(xx[2])*1e7),1e7)));
  ok(p(-1)**2>1e6,"small-stride explicit conditioning control");price++;
 }
}
console.log(JSON.stringify({exactPolynomialChecks:polys,majorantChecks:major,stopChecks:stop,
exactMatchedReadouts:momentEqual,distinctMatchedPairs:sparse,genuineGibbsReadouts:gibbs,conditioningDebits:price}));
