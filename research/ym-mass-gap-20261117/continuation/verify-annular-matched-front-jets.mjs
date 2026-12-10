// Node >=18. Exact positive-measure fixture plus independent ratio bounds.
function chk(ok,msg){if(!ok)throw Error(msg);}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;}
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const A=([a,b],[c,d])=>F(a*d+b*c,b*d);
const M=([a,b],[c,d])=>F(a*c,b*d);
const S=(u,[a,b])=>A(u,[-a,b]);
const D=([a,b],[c,d])=>F(a*d,b*c);
const E=([a,b],[c,d])=>a===c&&b===d;
const P=([a,b],k)=>F(a**BigInt(k),b**BigInt(k));
const Z=F(0),ONE=F(1);
const mu=k=>F(5n,(2n*BigInt(k)+5n)*4n**BigInt(k));
let moments=0,positivity=0,lagChecks=0,frontChecks=0;
for(let n=2;n<=22;n++){
 const nodes=Array.from({length:n},(_,i)=>F(n-1+i,2*(n-1)));
 const mass=F(1,n),eps=F(1n,2n*BigInt(n)*12n**BigInt(n-1));
 const h=nodes.map((xi,i)=>{
  let coeff=[ONE];
  for(let j=0;j<n;j++)if(i!==j){
    const xj=nodes[j],den=S(xi,xj),next=Array(coeff.length+1).fill(Z);
    for(let k=0;k<coeff.length;k++){
      next[k]=S(next[k],D(M(coeff[k],xj),den));
      next[k+1]=A(next[k+1],D(coeff[k],den));
    }
    coeff=next;
  }
  return coeff.reduce((acc,c,k)=>A(acc,M(c,mu(k))),Z);
 });
 const s=h.map(x=>S(mass,M(eps,x)));
 for(const wi of s){chk(S(wi,F(1,2*n))[0]>=0n,"signed redistribution must stay positive");positivity++;}
 for(let k=0;k<n;k++){
   const gap=nodes.reduce((acc,xi,i)=>A(acc,M(mass,P(xi,k))),Z);
   const soft=A(M(eps,mu(k)),nodes.reduce((acc,xi,i)=>A(acc,M(s[i],P(xi,k))),Z));
   chk(E(gap,soft),"moment matching");moments++;
 }
}
const logFact=n=>{let f=0;for(let j=2;j<=n;j++)f+=Math.log(j);return f;};
const q=Math.E*Math.E/16;
for(const n of [2,3,4,8,16,22,45,80]){
 for(const k of [n,n+1,n+7,2*n,4*n]){
    const logV=2*k*Math.log(n/2)-logFact(2*k+1);
    chk(logV<=k*Math.log(q)+1e-10,"filtered lab-time tail");lagChecks++;
 }
 for(const k of [n-1,n,n+1,2*n,4*n]){
    const logV=k*Math.log((n-1)**2/16)-logFact(k)-logFact(k+1);
    chk(logV<=k*Math.log(q)+1e-10,"proper-time front tail");frontChecks++;
 }
}
console.log(JSON.stringify({moments,positivity,lagChecks,frontChecks,tailRatio:q}));
