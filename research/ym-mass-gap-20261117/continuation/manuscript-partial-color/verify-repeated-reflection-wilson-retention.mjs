// Exact finite operator checks; these are not lattice simulations.
const I=[[1n,0n],[0n,1n]], D=[[2n,0n],[0n,0n]], E=[[1n,1n],[1n,1n]];
const X=[[0n,0n],[0n,2n]], choices=[D,E,X,[[1n,-1n],[-1n,1n]],[[2n,0n],[0n,2n]]];
const tr=A=>A[0][0]+A[1][1];
const adj=A=>[[A[0][0],A[1][0]],[A[0][1],A[1][1]]];
const times=(A,B)=>A.map((a,i)=>B[0].map((_,j)=>a[0]*B[0][j]+a[1]*B[1][j]));
const scal=(a,A)=>A.map(row=>row.map(x=>a*x));
const pow=(A,k)=>Array.from({length:k}).reduce(B=>times(A,B),I);
const gram=A=>times(A,adj(A));
const chain=(...A)=>A.reduce(times,I);
const eq=(a,b)=>{if(a!==b)throw Error(a+' != '+b);};
const le=(a,b)=>{if(a>b)throw Error(a+' > '+b);};
let circles=0, endpoints=0, monotone=0;
for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)for(let c=-2n;c<=2n;c++)for(let d=-2n;d<=2n;d++){
  const L=[[a,b],[c,d]], Lt=adj(L);
  for(const P of choices)for(const Q of choices)for(let k=1;k<=4;k++){
    // P and Q are twice orthogonal projectors. (Sqrt P)^2=P.
    eq(tr(pow(chain(P,L,Q,Lt),k))*4n**BigInt(k),tr(pow(gram(chain(P,L,Q)),k)));
    circles++;
    le(tr(pow(gram(chain(P,L,Q)),k)),16n**BigInt(k)*tr(pow(gram(L),k)));
    endpoints++;
  }
  for(let k=1;k<=4;k++){
    // Genuine non-proportional positive smooth contractions S<=I: normalized version of S=diag(1,1/4) and S'=diag(1/4,1).
    const B=chain([[2n,0n],[0n,1n]],L,[[1n,0n],[0n,2n]]);
    le(tr(pow(gram(B),k)),16n**BigInt(k)*tr(pow(gram(L),k)));
    monotone++;
  }
}
// Three separate hard seams need not even have a positive cyclic trace.
const e1=[[1n,0n],[0n,0n]], e2=[[1n,2n],[2n,4n]], e3=[[1n,-2n],[-2n,4n]];
eq(tr(chain(e1,e2,e3)),-3n); // normalized projectors give -3/25
// Strict two-end upper on the repeated trace and the original-period denominator warning.
const T=[[2n,0n],[0n,1n]], z2=tr(pow(T,2)), z4=tr(pow(T,4));
if(z4===z2**2n)throw Error('clock guard failed');
console.log({circles,endpoints,monotone,negativeCycles:1,clockGuards:1});
