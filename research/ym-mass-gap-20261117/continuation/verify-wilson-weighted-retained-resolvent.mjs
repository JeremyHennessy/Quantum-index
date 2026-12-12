// Independent finite-regulator controls for weighted Wilson marginal comparison.
// The Gaussian generator is formed from original-coordinate gradients, not from (2).
const check = (ok, where) => { if (!ok) throw Error(where) };
const create = (n, fn) => Array.from({length:n},(_,i)=>fn(i));
const sum = arr => arr.reduce((a,b)=>a+b,0);
const dot = (a,b) => sum(a.map((v,i)=>v*b[i]));
const mul = (A,x) => A.map(row=>dot(row,x));
const basis = (m,d) => {
  let out=[];
  const walk=(row,i,left)=>{
    if(i===m-1){out.push([...row,left]);return}
    for(let k=0;k<=left;k++)walk([...row,k],i+1,left-k);
  };
  walk([],0,d);return out;
};
function solve(M,b) {
 const n=b.length,A=M.map((row,i)=>[...row,b[i]]);
 for(let i=0;i<n;i++){
   let j=i; for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[j][i]))j=k;
   [A[i],A[j]]=[A[j],A[i]];check(Math.abs(A[i][i])>1e-15,"singular solve");
   for(let k=i+1;k<n;k++){const r=A[k][i]/A[i][i];for(let l=i;l<=n;l++)A[k][l]-=r*A[i][l]}
 }
 const x=Array(n).fill(0);
 for(let i=n-1;i>=0;i--){let r=A[i][n];for(let j=i+1;j<n;j++)r-=A[i][j]*x[j];x[i]=r/A[i][i]}
 return x;
}
let forms=0,resolvents=0,projection=0,largestResidual=0;
for(const m of [1,2,4,6])for(const r of [1,2])for(const regime of [0,1,2]) {
 const dim=m+r,k=create(m,e=>.4+.7*(e+1)),
       delta=create(r,j=>[.00013,.11,2][regime]*(1+.3*j)),
       C=create(r,j=>create(m,e=>((j+e)%2?-1:1)*(.2+.19*e+.3*j)*
         ((regime===1 && (j+e)%3===0)?0:1)));
 const cost=C.map(row=>row.map((v,e)=>Math.abs(v)*k[e]));
 const D=Math.max(...cost.map(sum),...create(m,e=>sum(cost.map(row=>row[e]))));
 for(const deg of [1,2]) {
  const bs=basis(dim,deg),target=basis(dim,deg-1),where=new Map(target.map((v,i)=>[v.join(),i]));
  const diffs=bs.map(alpha=>create(dim,j=>{
    const v=Array(target.length).fill(0);
    function pull(i,c){if(!alpha[i])return;const a=[...alpha];a[i]--;v[where.get(a.join())]+=c*Math.sqrt(alpha[i])}
    if(j<m)pull(j,Math.sqrt(k[j]));
    else {pull(j,Math.sqrt(delta[j-m]));for(let e=0;e<m;e++)pull(e,-C[j-m][e]*Math.sqrt(k[e]));}
    return v;
  }));
  const A=diffs.map(v=>diffs.map(w=>sum(v.map((q,i)=>dot(q,w[i])))));
  for(const theta of [.13,.5,.81]) {
   const weights=cost.map(row=>1/(1+D/(1-theta)*sum(row.map((v,e)=>v/(k[e]*k[e])))));
   const retain=a=>a.slice(0,m).every(x=>x===0);
   const diag=bs.map(a=>retain(a)?dot(a.slice(m),delta.map((d,j)=>d*weights[j])):
       theta*sum(k.map((ke,e)=>a[e]>0?ke:0)));
   for(let seed=0;seed<12;seed++){
    const f=bs.map((a,i)=>Math.cos((i+1)*(seed+1.17))+.24*Math.sin((i+3)*(seed+2.19)));
    const norm=dot(f,f),E=dot(f,mul(A,f)),lo=dot(f,diag.map((v,i)=>v*f[i]));
    check(E+1e-10>=lo,"form floor "+[m,r,regime,deg,theta,seed]);forms++;
    const remove=sum(f.map((v,i)=>retain(bs[i])?0:v*v));
    check(remove*Math.min(...k)<=E+1e-10,"fiber norm floor");projection++;
    for(const z of [.0007,.037,.9,17]){
     const M=A.map((row,i)=>row.map((v,j)=>v+(i===j?z:0)));
     const u=solve(M,f),actual=dot(f,u),upper=sum(f.map((v,i)=>v*v/(z+diag[i])));
     const lower=sum(f.map((v,i)=>retain(bs[i])?v*v/(z+dot(bs[i].slice(m),delta)):0));
     const err=Math.max(...mul(M,u).map((v,i)=>Math.abs(v-f[i])));
     largestResidual=Math.max(largestResidual,err);
     check(err<=2e-10 && lower<=actual+2e-9 && actual<=upper+2e-9 && actual<=norm/z+1e-8,
       "resolvent bracket "+[m,r,regime,deg,theta,seed,z,lower,actual,upper,err]);
     resolvents++;
    }
   }
  }
 }
}
// Compact Haar check: independent coordinate moment series and direct angular quadrature.
const haarMeanSeries = k => {
 let m=1,z=1,d=0,term=1;
 for(let n=1;n<=38;n++){
  m*=(2*n-1)/(2*n+2);
  term*=k*k/((2*n)*(2*n-1));
  z+=term*m;d+=m*(k===0?0:2*n*term/k);
 }
 return d/z;
};
const haarMeanAngle = k => {
 let z=0,d=0;
 for(let i=0;i<4096;i++){
  const u=(i+.5)*Math.PI/4096,q=Math.cos(u),w=Math.sin(u)**2*Math.exp(k*q);
  z+=w;d+=q*w;
 }
 return d/z;
};
let spherical=0;
for(const beta of [2,8,32,128,512,2048])for(const s of [1e-3,1e-4,1e-5]){
 const rho=2*Math.sin(s/2),k=beta*rho;
 const viaMoments=haarMeanSeries(k)*Math.sin(s)/rho;
 const viaAngle=haarMeanAngle(k)*Math.sin(s)/rho;
 check(Math.abs(viaMoments-viaAngle)<4e-14,"Haar quadrature");spherical++;
 if(s===1e-5)check(Math.abs((4*viaMoments)/(beta*s)-1)<2e-5,"gauge-loop cancellation slope");
}
// Quadratic soft retained source: independent even Gaussian round-trip formula.
// With one active leaf, Hessian K is positive. Both entries of the last
// row of exp(-t K) and the original joint covariance are needed for the
// normalized retained-y autocorrelation.
let soft=0;
for(const eps of [.2,.02,.002,.0002,.00002])for(const c of [.3,1,3]){
 const a=1,b=-c,d=c*c+eps;
 const lp=(a+d+Math.hypot(a-d,2*b))/2,lm=eps/lp;
 const t=1/eps;
 const m22=((d-lm)*Math.exp(-t*lp)+(lp-d)*Math.exp(-t*lm))/(lp-lm);
 // for initial y covariance vector (c,1)/eps, need the offdiagonal term as well
 const m21=b*(Math.exp(-t*lp)-Math.exp(-t*lm))/(lp-lm);
 const corr=m22+c*m21;
 const actual=2*corr*corr; // squared L2 norm at time t/2
 check(actual>=2*Math.exp(-2*eps*t)-1e-12 && actual<=2+1e-12,"even neutral survives");
 soft++;
}
console.log({forms,resolvents,projection,spherical,soft,largestResidual});
