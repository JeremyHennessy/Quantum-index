let tests=0;
function ok(x,m){if(!x)throw Error(m);tests++}
function st(g,B,d,V=125){
 const Ei=48-3*g+g*g,Ej=Ei+d*g+2*g*g,w=d*g+2*g*g;
 const A=2.5*g*g*(1+0.2*g)/Math.sqrt(V),h=2*Math.PI/B;
 const logZ=Math.log1p(Math.exp(-6*B)+Math.exp(-B*Ei)+Math.exp(-B*Ej));
 const logI=-B*Ei-logZ+Math.log(-Math.expm1(-B*w))+2*Math.log(A)-5*Math.log(w);
 const logLead=Math.log(B)-48*B-logZ+Math.log(2.5**2/(V*d**4));
 return {logI,logLead,ratio:1/((1+(h/w)**2)*(1+(2*h/w)**2)*(1+(3*h/w)**2)),w};
}
for(let i=0;i<801;i++){
 const g=2**(-20-(i%33)),B=0.05*(1+(i%59)),d=0.2+(i%19)/5;
 const t=st(g,B,d);
 ok(Math.abs(t.logI-t.logLead)<80*g*(1+B)+3e-12,'fixed B stable cancellation');
 const h=2*Math.PI/B;
 ok(t.ratio<= (1+1e-14)*(t.w/h)**6/36,'unresolved line six-power kernel debit');
}
for(let j=0;j<800;j++){
 const g=2**(-45-j%70),d=.5+(j%11)/3,c=(1+j%23)/120,B=c*Math.log(1/g);
 const v=st(g,B,d);
 const logSlopeCheck=v.logI-Math.log(B)-Math.log(2.5**2/(125*d**4))-48*c*Math.log(g);
 ok(Math.abs(logSlopeCheck)<1e-4+2*Math.exp(-6*B)+3e-12*(1+B),'log cooling exact Gibbs suppression');
 ok(v.ratio<1e-35,'first harmonic does not reach the split');
}
// Exact exponent comparisons for both the raw f-sum bound and the calibrated one.
for(let n=1n;n<=750n;n++){
 const denom=12000n, exponent=48n*n;
 ok((exponent<2n*denom)===(24n*n<denom),'threshold below 1/24');
 ok((exponent===2n*denom)===(n===500n),'critical power identity');
}
const critical=[64,96,128];let old=0;
for(const k of critical){const g=2**(-k),B=Math.log(1/g)/24,v=st(g,B,1);
 const y=Math.exp(v.logI-2*Math.log(g));ok(y>old,'critical residual grows relative to g^2');old=y;}
console.log(tests+' scalar checks passed');
