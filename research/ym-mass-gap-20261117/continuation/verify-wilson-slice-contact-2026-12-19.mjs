// Exact rational negative control for the same conditional/time-support mechanism.
let assertions=0;
function check(x){ assertions++; if(!x) throw Error("exact check "+assertions); }
for(let n=4;n<=12;n++){
  const A=Array.from({length:n},()=>[0n,0n,0n,0n]);
  for(let m=0;m<2**n;m++){
    const x=Array.from({length:n},(_,j)=>(m>>j)&1?1n:-1n);
    const xp=x.map((_,j)=>2n*(x[(j+n-1)%n]+x[(j+1)%n])); // 5 E[X_j | outside j]
    let w=1n;
    for(let i=0;i<n;i++) if(x[i]===x[(i+1)%n]) w*=3n;
    for(let d=0;d<n;d++){
      const [f,g,p,q]=[5n*x[0],5n*x[d],xp[0],xp[d]];
      A[d][0]+=w*f*g; A[d][1]+=w*p*g; A[d][2]+=w*f*q; A[d][3]+=w*p*q;
      check((Math.min(d,n-d)>=2)===(d!==0&&d!==1&&d!==n-1));
    }
  }
  for(let d=2;d<=n-2;d++) check(A[d].every(z=>z===A[d][0]));
  check(A[0][0]>A[0][3]); check(A[1][0]!==A[1][3]); check(A[1][3]===A[n-1][3]);
}
// 12 times the six-entry squared Euclidean contrast, then spatial greedy factor 5.
const doubled = [2,2,2,2,-1,-1];
const twiceMean=doubled.reduce((a,b)=>a+b,0)/6;
check(doubled.reduce((a,b)=>a+(b-twiceMean)**2,0)===12);
for(let n=4;n<=40;n++) for(let t=0;t<n;t++) for(let s=0;s<n;s++){
  const deps=j=>new Set([(j+n-1)%n,j,(j+1)%n]);
  if(Math.min(Math.abs(t-s),n-Math.abs(t-s))>=2){
    check(!deps(t).has(s)); check(!deps(s).has(t));
  }
}
console.log(assertions+" exact checks");
