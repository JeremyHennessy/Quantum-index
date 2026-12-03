// Exact integer finite-group check (Q8), not an SU(2) numerical integration.
const M=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]];
const mul=(a,b)=>Math.sign(a*b)*M[Math.abs(a)-1][Math.abs(b)-1];
const inv=a=>Math.abs(a)==1?a:-a;
const G=[1,-1,2,-2,3,-3,4,-4];
const f=(x,y)=>[0,19,7,5,3][Math.abs(mul(x,inv(y)))] + (mul(x,inv(y))===-1?-3:0);
const t=(x,y)=>G.reduce((s,z)=>s+f(x,z)*f(z,y),0);
let checks=0;
for(const a of G)for(const b of G)for(const c of G) {
 let three=0;
 for(const x of G)for(const y of G)for(const z of G)
  three+=f(y,x)*f(z,y)*f(mul(b,y),mul(a,x))*f(mul(c,z),mul(b,y));
 if(three!==8*t(b,a)*t(c,b))throw Error("noncommuting pin factor");
 let p=0;
 for(const x of G)for(const z of G)p+=t(z,x)*t(mul(c,z),mul(a,x));
 if(p!==8*G.reduce((s,u)=>s+t(c,u)*t(u,a),0))throw Error("long pair");
 checks+=2;
}
const long=c=>G.reduce((s,u)=>s+t(c,u)*t(u,1),0);
if(!(long(1)>long(-1)))throw Error("nonconstant center contrast");
console.log(checks,"exact noncommuting factorization cases; plus one center contrast",long(1),long(-1));
