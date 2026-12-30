// Exact discrete posterior-risk identity with correlated observed pads and hidden source.
const gcd=(a,b)=>{a=a<0n?-a:a;while(b){[a,b]=[b,a%b]}return a||1n},Q=(n,d=1n)=>{let g=gcd(n,d);return [n/g,d/g]},add=([a,b],[c,d])=>Q(a*d+b*c,b*d),sub=([a,b],[c,d])=>Q(a*d-b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),sq=a=>mul(a,a),eq=(a,b)=>a[0]*b[1]===a[1]*b[0];let checks=0,assert=x=>{if(!x)throw Error("check "+checks);checks++};
for(let k=3;k<=9;k++)for(let seed=1;seed<=20;seed++){
 // Hidden binary active X; observed pads have correlated marginal via X.
 let w=[[],[]],N=0n;for(let x=0;x<2;x++)for(let i=0;i<k;i++)for(let j=0;j<k;j++){let v=BigInt((1+(i+seed*x)%5)*(1+(j+seed+x*3)%7)*(x?2:1));w[x].push(v);N+=v}
 const Y=w[0].map((v,i)=>Q(w[1][i],v+w[1][i]));let risk=Q(0n),riskDelta=Q(0n),newW=[Array(k*k).fill(0n),Array(k*k).fill(0n)];
 for(let x=0;x<2;x++)for(let i=0;i<k;i++)for(let j=0;j<k;j++){
  let a=i*k+j;for(let di of [-1,1])for(let dj of [-1,1]){let b=((i+di+k)%k)*k+(j+dj+k)%k;newW[x][b]+=w[x][a];risk=add(risk,mul(Q(w[x][a],4n*N),sq(sub(Y[b],Y[a]))))}
 }
 for(let x=0;x<2;x++)for(let a=0;a<k*k;a++)riskDelta=add(riskDelta,mul(Q(newW[x][a]-4n*w[x][a],4n*N),sq(sub(Q(BigInt(x)),Y[a]))));
 assert(eq(risk,riskDelta));assert(risk[0]>=0n);
 for(let x=0;x<2;x++){assert(newW[x].reduce((a,b)=>a+b,0n)===4n*w[x].reduce((a,b)=>a+b,0n))}
}
// Gaussian exact chi² formula exercised stable logarithms for dense scaling.
let scaling=[];for(let a of [1e-2,1e-3,1e-4,1e-5,1e-6]){
 let kap=Math.log(1/a),delta2=kap*a*a,M=Math.round(a**-3),lc=x=>x<1e-3?Math.log1p(2*Math.sinh(x/2)**2):Math.log(Math.cosh(x));
 scaling.push({a,M,independentLogSecondMoment:M*lc(delta2),coherentLogSecondMoment:M*delta2-Math.log(2)});
}
console.log(JSON.stringify({checks,scaling,scope:"140 exact finite posterior risk identities, positivity and mass preservation; Gaussian log moment formula analytic"}));
