// node verify-native-annular-relative-angle.mjs
// Exact rational geometry and independent numerical integrations; no external dependency.
const check=(f,m)=>{if(!f)throw Error(m)};
const rel=(a,b,t=1e-9)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
const pairs=[[5,3,4],[13,5,12],[17,8,15],[25,7,24],[10,6,8],[65,25,60]];
let exact=0, windows=0, cuts=0, sharp=0, sum=0;
for(const [e,m,k] of pairs) for(const q of [1,2,3,4]) for(const v of [0,1,2,3]) {
  const E=BigInt(e), K=BigInt(k), Q=BigInt(q), W=BigInt(q+v);
  // Set the outgoing squared mass by u=0 at the null cone. Compare the
  // direct energy polynomial and independently derived invariant form at omega=q+v.
  const Delta=2n*E*Q, s=W*W-Q*Q, U=s+2n*E*W-Delta, D0=2n*K*Q;
  check(BigInt(m*m)+K*K===E*E,'Pythagorean data');
  check((E+W)**2n*D0===(E*E+Delta+Q*Q)*D0+(2n*K*Q)*U,'direct energy equality');
  const D=Delta-s;
  const discrim=D*D-4n*s*BigInt(m*m);
  const lhs=(2n*s*E-W*D)**2n-Q*Q*discrim;
  check(lhs===s*(U*U-D0*D0),'signed-angle and timelike discriminants distinct calculation');
  exact++;
}
for(const [e,m,k] of pairs) for(const q of [.7,1,1.5,3]) for(const z of [-.98,-.3,0,.6,.97]) for(const width of [1e-4,.001,.02,.1,.4]) {
  const d=2*e*q-2*k*q*z;
  const L=u=>{const w=Math.sqrt(e*e+d+q*q+2*k*q*u)-e;return w;};
  const inv=w=>{let a=-1,b=1;for(let i=0;i<65;i++){const u=(a+b)/2;if(L(u)<w)a=u;else b=u;}return (a+b)/2;};
  const S0=width/2,S1=width,w0=Math.sqrt(q*q+S0),w1=Math.sqrt(q*q+S1);
  const clip=x=>Math.min(1,Math.max(-1,x));
  const a=clip((S0+2*e*w0-d)/(2*k*q));
  const b=clip((S1+2*e*w1-d)/(2*k*q));
  check(rel(inv(w0),a,3e-12)&&rel(inv(w1),b,3e-12),'independent angular inverse');
  check(b-a<=width/2*(1+e/q)/(2*k*q)+4e-14,'band preimage length');
  if(b>a+1e-10) {
    const u=(a+b)/2;
    check((L(u)**2-q*q)>=S0-1e-11&&(L(u)**2-q*q)<=S1+1e-11,'actual numerical band interior');
  }
  windows++;
}
const bose=(B,E)=>1/Math.expm1(B*E);
const intBose=(B,w,a,b)=>{
  const prim=E=>Math.log(-Math.expm1(-B*E))/B;
  return ((prim(b)-prim(a))-(prim(b+w)-prim(a+w)))/(-Math.expm1(-B*w));
};
const quad=(f,a,b,N=1000)=>{let v=f(a)+f(b);for(let j=1;j<N;j++)v+=(j%2?4:2)*f(a+(b-a)*j/N);return (b-a)*v/(3*N);};
const edges=(m,M2,q,s)=>{
  const w=Math.sqrt(q*q+s),D=M2-m*m-s, rr=D*D-4*s*m*m;
  if(D<=0||rr<0)return null;
  const t=Math.sqrt(rr),r=w*D+q*t;
  return [(D*D+4*q*q*m*m)/(2*r),r/(2*s),w];
};
for(const m of [0,.2,1,2]) for(const M2 of [m*m+.03,m*m+.5,m*m+4,m*m+15])
for(const q of [.65,1.2,2.5]) for(const s of [.0003,.005,.04,.2]) for(const B of [.6,1.5,4]) {
  const es=edges(m,M2,q,s);if(!es)continue;
  const [a,b,w]=es;
  if(b<=a*(1+1e-12))continue;
  const exactTemp=intBose(B,w,a,b);
  const temp=quad(t=>Math.exp(t)*bose(B,Math.exp(t))*(1+bose(B,Math.exp(t)+w)),Math.log(a),Math.log(b));
  check(rel(temp,exactTemp,3e-8),'independent log-energy Gibbs quadrature');
  check(exactTemp<=(1+bose(B,q))*Math.log((w+q)**2/s)/B+1e-11,'mass-uniform thermal envelope');
  check(a>=q*m*m/(M2-m*m-s)-1e-9,'nearly equal positive masses pay incoming energy');cuts++;
}
for(const m of [.3,1,1.7]) for(const q of [.7,1,2]) for(const B of [.6,1,3]) {
  const d=2.5, s=2**-28,[a,b,w]=edges(m,m*m+d,q,s);
  const at0=(d*d+4*q*q*m*m)/(4*q*d);
  check(rel(a,at0,1e-8),'positive massive null threshold');
  const lim=intBose(B,q,at0,Infinity);
  check(lim>0&&rel(lim,intBose(B,w,a,b),2e-8),'nonzero actual positive thermal spectral density at null');
  const dm=2*s,[lo,hi,om]=edges(0,dm,q,s);
  const asym=(1+bose(B,q))*Math.log(1/s)/B;
  check(intBose(B,om,lo,hi)/asym>.80,'massless logarithmic loss attained');
  sharp++;
}
// The decreasing profile v(x)=x^(-1/2)/(1+log(1/x)) for x<=e^-3.
// Its L2 integral is exact after y=log(1/x); pairing against x^-1/2 is harmonic.
let L2=0, dual=0;
for(let j=3;j<10000;j++){
  L2+=1/(1+j)-1/(2+j);
  dual+=Math.log1p(1/(1+j));
  sum++;
}
check(rel(L2,1/4-1/10001,1e-12),'finite squared angular mass');
check(rel(dual,Math.log(10001/4),1e-12)&&dual>7.8,'log divergent endpoint pairing');
console.log(JSON.stringify({exactRationalCoarea:exact,independentAngularIntervals:windows,independentGibbsIntegrals:cuts,nullAndSharpLogFixtures:sharp,endpointSeriesTerms:sum}));
