// Run with node; pure standard JS. Independent finite matrices and box-spline densities.
'use strict';
const assert = (p, why) => { if (!p) throw Error(why); };
const near = (x,y,e=1e-11) => assert(Math.abs(x-y)<=e, `${x} versus ${y} (tol ${e})`);
const F=x=>x===0?0:Math.sin(x)**4/(x*x);
const bin=(n,k)=>k===0?1:bin(n-1,k-1)*n/k;
const fact=n=>n<=1?1:n*fact(n-1);
function density(M, t) {
  let result=0;
  for(let k=0;k<=M;k++) {
    const rs=[...Array(2*(M-k)).fill(1),...Array(2*k).fill(2)];
    const r=rs.reduce((s,v)=>s+v,0);
    if(Math.abs(t)>=r) continue;
    let z=0;
    for(let bits=0;bits<2**rs.length;bits++){
      let x=t+r, sign=1;
      for(let j=0;j<rs.length;j++) if((bits>>j)&1){x-=2*rs[j];sign*=-1;}
      if(x>0) z+=sign*x**(rs.length-1);
    }
    result+=(-1)**k*bin(M,k)*z/(fact(rs.length-1)*rs.reduce((s,v)=>s*2*v,1));
  }
  return result;
}
let filters=0, clocks=0, matrix=0, sharp=0;
for(const M of [1,2])for(const r of [.08,.23,.6,1]) {
  const l=2*Math.PI/r, D=4*(r/Math.PI)**(2*M);
  const co=Array.from({length:1+Math.floor(4*M/r)},(_,n)=>r*density(M,n*r));
  const poly=x=>co[0]+2*co.slice(1).reduce((s,c,i)=>s+c*Math.cos((i+1)*r*x),0);
  for(let j=-24;j<=24;j++) {
    const x=j*l/48;
    let p=0;
    for(let n=-16000;n<=16000;n++) p+=F(x+n*l)**M;
    near(poly(x),p,4/((15999*l)**(2*M-1)*l*(2*M-1))+2e-11);
    assert(p>=F(x)**M-1e-12&&p-F(x)**M<=D+1e-12,'central alias bound');
    near(poly(x),poly(x+l),2e-12);
    filters++;
  }
}
const mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const moment=(x,t)=>x===0?t:-Math.expm1(-t*x)/x;
function trapezoid(x,h,m) {
  let z=(1+Math.exp(-h*m*x))/2;
  for(let j=1;j<m;j++)z+=Math.exp(-j*h*x);
  return h*z;
}
for(const h of [.001,.025,.2,1])for(const m of [1,2,7,20])for(const x of [0,1e-6,.001,.1,1,3,30,300,30000]) {
  const t=h*m, trap=trapezoid(x,h,m), tm=moment(x,t);
  const formula=x===0?t:(h/2)*(-Math.expm1(-t*x))*(1+2/Math.expm1(h*x));
  near(trap,formula,2e-12);
  assert(trap>=tm-1e-12&&trap<=Math.min(t,tm+h/2)+1e-12,'monotone convex quadrature');
  clocks++;
}
for(const h of [.03,.2,.7])for(const m of [1,3,8])for(const x of [.02,.5,5,60])for(const common of [-.1,0,1]) {
  const t=h*m, e=[Math.exp(-h*common),0,0,Math.exp(-h*(common+x))];
  const amp=lambda=>{
    const c=Math.cosh(h*lambda/2),s=-Math.sinh(h*lambda/2),k=[c,s,s,c];
    const q=mul(mul(k,e),k);
    let p=[1,0,0,1];for(let i=0;i<m;i++)p=mul(p,q);
    const rootZ=Math.exp(-t*common)*Math.sqrt(1+Math.exp(-2*t*x));
    return p[1]/rootZ;
  };
  const exact=-trapezoid(x,h,m)/Math.sqrt(1+Math.exp(-2*t*x));
  for(const l of [.003,.013])assert(Math.abs((amp(l)-amp(-l))/(2*l)-exact)
    <=t**3*l*l*Math.exp(t*l)/6+1e-13,'native noncommuting centered error');
  matrix+=2;
}
for(const m of [32,64,128,256]) {
  const t=1,h=t/m,eta=.08, x=1.3*eta+2*Math.PI/h;
  const alias=F(1.3);
  const falseAmp=alias*trapezoid(x,h,m)/Math.sqrt(1+Math.exp(-2*t*x));
  assert(F(x/eta)<.001,'continuous filter is small');
  assert(falseAmp/h>=alias*.49,'linear aliases cannot be ignored');
  sharp++;
}
console.log(JSON.stringify({filters,clocks,matrix,sharp}));
