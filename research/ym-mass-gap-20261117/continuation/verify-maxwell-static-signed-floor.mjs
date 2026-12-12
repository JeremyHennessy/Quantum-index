// Polynomial tensor and Bose/geometric-series checks (not a Wilson calculation).
const ok=(x,m)=>{if(!x)throw Error(m)};
let tensor=0,thermal=0,cooling=0;
const weights=[[-1,1],[1,-1],[1,1],[1,0],[0,1],[3,2],[2,-3]];
for(const x of [0,1e-7,.02,.13,.4,1,2,4,16,50,97])for(const [a,b] of weights){
 const E=2*(x*x+x+1)**2+4*(x+1)**2, EB=2*x*x*(x+1)**2;
 ok(E-EB===(8*x*x+12*x+6)||Math.abs(E-EB-(8*x*x+12*x+6))<5e-7,"eigenvalue");
 ok((a*a+b*b)*E+2*a*b*EB>0,"positive signed block");
 if(a===-b)ok(Math.abs((a*a+b*b)*E+2*a*b*EB-(16*x*x+24*x+12)*a*a)<1e-6,"opposite sign thermal block");
 tensor++;
}
for(const s of [.005,.01,.03,.08,.13,.2,.45,1,2.1,4,6]){
 const q=Math.exp(-2*s),f=x=>(2*x*x+3*x+1.5)*Math.exp(-2*x);
 let total=f(0);for(let i=1;i<=Math.ceil(32/s);i++)total+=2*f(i*s);
 const closed=1.5+2*(2*s*s*q*(1+q)/(1-q)**3+3*s*q/(1-q)**2+1.5*q/(1-q));
 ok(Math.abs(total-closed)<2e-10*Math.max(1,total),"exact geometric series");thermal++;
 if(s<=.03){ok(Math.abs(s*closed-4)<3e-6,"cooling limit");cooling++}
}
console.log(JSON.stringify({tensorPolynomials:tensor,finitePeriodSeries:thermal,coolingChecks:cooling}));
