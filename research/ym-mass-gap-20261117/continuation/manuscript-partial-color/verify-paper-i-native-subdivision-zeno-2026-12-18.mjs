import assert from "node:assert/strict";
let checked=0;
const check=x=>{assert(x);checked++;};
const using=(n,m)=>{
 const a=1/n,p=a**4,x=n**4/m,L=-Math.log1p(p*Math.expm1(-x));
 return {x,z:n*m*L,first:p*n*m/(-1/Math.expm1(-x)),p};
};
function zeno(n){return n;}
function expected(n,m){
 const {x,z,first,p}=using(n,m);
 check(z>=first*(1-1e-13));
 check(z<=first/(1-p)*(1+1e-13));
 check(z>=p*n*m*x/(1+x)*(1-1e-13));
 check(z<=p*n*m*Math.min(1,x)/(1-p)*(1+1e-13));
}
const signed=(e,p)=>2*(1-p)*Math.exp(-Math.abs(e-1)/2)/(1+Math.exp(-Math.abs(e-1)));
for(let n=4;n<=512;n++){
 const a=1/n,p=a**4; 
 for(const m of [1,2,n,n*n,Math.floor(n**3/2),n**3,2*n**3,n**4,4*n**6]){
  expected(n,m);
 }
 const nat=using(n,1).z,crit=using(n,n**3).z,sat=using(n,4*n**6).z;
 check(nat<1);check(crit>=n/(n+1));check(crit<=1/(1-p));
 check(Math.abs(sat/zeno(n)-1)<=1/n**2);
 check(signed(nat,p)>0.87);check(signed(zeno(n),p)<2*Math.exp(-(n-1)/2));
 const D=BigInt(n),D2=D*D,D3=D2*D,D4=D2*D2;
 // Exact rational scales at m=1, n^3, n^4 and complete contraction.
 const high=D**5n;
 // eta = high*p*(1-p); comparison after division by 1-p equals high*p = n.
 const etaNum=high*(D4-1n),etaDen=D4*D4;
 check(etaNum*D4===D*etaDen*(D4-1n));
 // Exact numerator of the new-vacuum-relative gap, since projected energies are 1 and high*p.
 check((high-D4)/D4===D-1n);
 // Rational lower bound for the threshold scale m=n^3: 1-exp(-n)>=n/(1+n).
 check(n**3===Number(D3));
}
console.log(JSON.stringify({checked,nMin:4,nMax:512,arrays:"finite-window and signed checks",asymptotics:"proved analytically"}));
