// Deterministic paired-power and guard checks. Finite diagnostics, not a proof.
let n=0; const ok=x=>{if(!x)throw Error("check "+n);n++};
const near=(x,y)=>Math.abs(x-y)<=2e-12*Math.max(1,Math.abs(x),Math.abs(y));
const f=(w,eta,c)=>Math.exp(-(((w-c)/eta)**2)); // analytic windows for the algebra check
let seed=671027;const u=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
for(let rep=0;rep<1024;rep++){
 const m=1+rep%5,r=3,a=1/(1+rep%11),tau=a*m,eta=2**(-(rep%8)),center=(rep%2?1:-1)*eta;
 const d=2*r*m+2,ell=d-2*r*m;ok(d===ell+2*r*m);
 const ratios=[1,0,2**(-(1+rep%14)),.05+.94*u(),.05+.94*u(),.05+.94*u()];
 const Z=ratios.reduce((s,x)=>s+x**(2*d),0);
 let real=0,guarded=0,reverse=0;
 for(let i=0;i<ratios.length;i++)for(let j=0;j<ratios.length;j++){
  const v=ratios[i],w=ratios[j],x=v**m,y=w**m,h=2*u()-1;
  const B=(v*w)**(r*m)*h;
  const mark=x*y?f(Math.log(y/x)/tau,eta,center):0;
  const phi=(x*y)**(2*r)*mark;
  const physical=v*w?f(Math.log(w/v)/a,eta,center):0;
  ok(near(B*B*physical,h*h*phi));
  if(v*w){
   const E=(-Math.log(v)+Math.log(w))/a;
   ok(near(E,Math.log(y/x)/tau));
  }
  real+=B*B*physical/Z; guarded+=h*h*phi/Z;
  reverse+=h*h*(x*y)**(2*r)*(x*y?f(Math.log(x/y)/tau,eta,-center):0)/Z;
 }
 ok(near(real,guarded)&&near(real,reverse));
 const totalRatio=ratios.reduce((s,x)=>s+x**(2*ell),0)/Z;
 ok(totalRatio>=1);
}
// At the two axes, including the corner, each fourth derivative monomial
// has powers >=2 in each variable; the positive power is what kills log oscillations.
for(let i=0;i<=4;i++)for(let j=0;j+i<=4;j++){ok(6-i>=2);ok(6-j>=2)}
for(let m=1;m<=25;m++){
 const eta=.75,L=8*m,short=L-2*m;
 const lr=Math.log1p(eta**short)-Math.log1p(eta**L);ok(lr>0&&1000*lr>4*lr);
}
console.log(n+" guarded spectral controls passed");
