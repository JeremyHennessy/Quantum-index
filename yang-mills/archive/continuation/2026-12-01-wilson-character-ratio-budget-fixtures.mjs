function tail(beta,D){
 const J=D+1;
 let fact=1;for(let j=1;j<=J;j++)fact*=j;
 const q=beta*(J+2)/(2*(J+1)**2);
 if(q>=1)throw Error('geometric ratio');
 return Math.exp(beta+beta*beta/(4*(J+1)))*(J+1)*(beta/2)**J/fact/(1-q);
}
function budget(beta,D,E,k,b){
 const e=tail(beta,D),minus=Math.log1p(-e),plus=Math.log1p(e);
 return {D,e,logPurityHalfWidth:-2*k*E*minus,logOverlapSafeWidth:E*(2*b+k)*(plus-minus)};
}
const beta=2.5,E=192,k=12,b=7;
const series=Array.from({length:8},(_,i)=>budget(beta,12+i,E,k,b));
const pass=series.find(x=>x.logOverlapSafeWidth<=1e-6);
if(!pass)throw Error('no cutoff');console.log(JSON.stringify({series,pass,rankLog10:48*Math.log10(pass.D+1)}));
// Loewner order does not order open quadratic moments of powers.
const A=[[3,1],[1,6]],B=[[2,2],[2,5]],v=[2,1];
const pow2=(X)=>X.map(r=>r[0]*v[0]+r[1]*v[1]).reduce((s,x)=>s+x*x,0);
if(A[0][0]-B[0][0]!==1||A[0][1]-B[0][1]!==-1||A[1][1]-B[1][1]!==1||pow2(A)!==113||pow2(B)!==117) throw Error("example");
