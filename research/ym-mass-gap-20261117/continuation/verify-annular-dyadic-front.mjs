// Node >=18 (also runnable as Code Mode JS). Deterministic bounded fixtures.
// These verify the elementary estimates and the asymptotic coefficient, not Wilson dynamics.
let dyadic=0, front=0, limits=0, controls=0;
function check(x,msg){if(!x)throw Error(msg);}
const c=4,N=6;
for(const T of [1,1.1,2,3.2,9,67,120,12345,1e7]){
  for(const D of [0,.1,.9,1,2,3,8,34,543,2*T,12*T,12345678]){
    let basic=0,weighted=0;
    for(let j=1;j<=85;j++){
      const d=2**(-j), f=d**(-1.5)*Math.min(1,(d*T)**2);
      basic+=f;
      weighted+=f*(1+Math.max(0,D-c*d*T))**(-N);
    }
    check(basic<=8*T**1.5,"unsplit dyadic sum");dyadic++;
    check(weighted<=240*(T/(1+D))**1.5,"localized dyadic sum");front++;
  }
}
const bump=(q,a,b)=>q>a&&q<b?Math.exp(-1/(4*(q-a)*(b-q)/(b-a)**2)):0;
function mid(f,a,b,n){let u=0;for(let i=0;i<n;i++)u+=f(a+(i+.5)*(b-a)/n);return u*(b-a)/n;}
const a0=q=>bump(q,1,2), g=u=>bump(u,.25,1.25);
const L=.6, b=2, n=96,m=120;
let reLimit=mid(q=>q*a0(q)*mid(u=>g(u)*(Math.cos(L*u/(2*q))-2*Math.cos(L*(u-b)/(2*q))+Math.cos(L*(u-2*b)/(2*q))),.25,1.25,m),1,2,n);
let imLimit=mid(q=>q*a0(q)*mid(u=>g(u)*(Math.sin(L*u/(2*q))-2*Math.sin(L*(u-b)/(2*q))+Math.sin(L*(u-2*b)/(2*q))),.25,1.25,m),1,2,n);
check(Math.hypot(reLimit,imLimit)>.003,"nonzero outgoing coefficient");
for(const d of [2**-8,2**-11,2**-14,2**-17,2**-20]){
  // Exact rationalization of sqrt(q^2+s)-q, away from roundoff cancellation as d -> 0.
  function sample(trig){
    return mid(q=>q*mid(u=>g(u)*[1,-2,1].reduce((z,w,j)=>{
      const h=u-j*b,s=d*h;
      return z+w*a0(q)*(1+s/10)*trig(L*h/(Math.sqrt(q*q+s)+q));
    },0),.25,1.25,m),1,2,n);
  }
  const err=Math.hypot(sample(Math.cos)-reLimit,sample(Math.sin)-imLimit);
  check(err<.2*d,"finite-scale outgoing phase convergence");limits++;
}
const phaseScales=[2**-3,2**-6,2**-12,2**-20];
for(const d of phaseScales){
  for(const q of [1,1.1,1.5,1.9,2]){
    for(const h of [-4,-2,-.1,0,.25,.75,1.25]){
      const x=d*h;
      if(q*q+x<=.5)continue;
      check(Math.abs(q/Math.sqrt(q*q+x)-1)< 4*d,"radial stationarity neighborhood");controls++;
    }
  }
}
console.log(JSON.stringify({dyadic,front,limits,controls,frontCoefficient:[reLimit,imLimit]}));
