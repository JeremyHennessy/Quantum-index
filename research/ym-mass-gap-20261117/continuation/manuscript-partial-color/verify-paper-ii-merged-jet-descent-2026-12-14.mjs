// Actual six-slot bracket columns, no fused CG input to the coefficient check.
const P=65521, mod=x=>(x%P+P)%P;
const insist=(ok,msg)=>{if(!ok)throw new Error(msg)};
function pow(x,e){let r=1;for(;e;e>>=1,x=mod(x*x))if(e&1)r=mod(r*x);return r}
function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-k+i)/i;return Math.round(a)}
function pivots(cols,n){
 let B=[];
 for(const a of cols){
  const v=Int32Array.from(a,mod);
  for(let i=0;i<n;i++)if(v[i]){
   const u=B[i],f=v[i];if(u){v[i]=0;for(let j=i+1;j<n;j++)v[j]=mod(v[j]-f*u[j]);}
   else{const z=pow(f,P-2);for(let j=i;j<n;j++)v[j]=mod(v[j]*z);B[i]=v;break;}
  }
 }
 return B;
}
function solve(A,b){
 const d=A.length, R=A.map((r,i)=>r.map(mod).concat(mod(b[i])));
 for(let i=0;i<d;i++){
   const j=R.findIndex((r,j)=>j>=i&&r[i]);insist(j>=0,'bad confluent minor');
   [R[i],R[j]]=[R[j],R[i]];const z=pow(R[i][i],P-2);
   for(let k=i;k<=d;k++)R[i][k]=mod(R[i][k]*z);
   for(let j=0;j<d;j++)if(j!==i){const z=R[j][i];for(let k=i;k<=d;k++)R[j][k]=mod(R[j][k]-z*R[i][k]);}
 }
 return R.map(r=>r[d]);
}
// Construct the normalized merged germs by literally expanding distinct moving powers.
// Check t^u e_u has no cluster-quotient terms below the sum of the two jet lengths.
let weighted=0, checks=0, onePast=0;
for(let N=3;N<=16;N++)for(let s=1;s<N;s++)for(let t=1;s+t<=N;t++){
 const H=s+t;
 for(const h of [1,2,5,19]){
  const M=Array.from({length:t},(_,i)=>Array.from({length:t},(_,j)=>mod(choose(N-j,s+i-j)*pow(P-h,s+i-j<0?0:s+i-j))));
  for(let u=s;u<H;u++){
   const x=solve(M,Array.from({length:t},(_,i)=>+(s+i===u)));
   for(let r=s;r<=N;r++){
    let sum=0;for(let j=0;j<t;j++)if(j<=r)sum=mod(sum+x[j]*mod(choose(N-j,r-j)*pow(P-h,r-j)));
    if(r<H)insist(sum===+(r===u),'weighted initial germ');
    // For every nonzero entry, all summands have the same *actual* exponent r.
    for(let j=0;j<t;j++)if(j<=r&&x[j])insist(j+(r-j)===r,'homogeneous transverse exponent');
    checks++;
   }
   weighted++;
  }
  // Exact symbolic adverse control: the fixed and moving jet span admits e_H as
  // independent; at budget H+1 a test projector which takes e_H to 1 sees a pole.
  const cols=Array.from({length:s},(_,j)=>Array.from({length:N+1},(_,r)=>+(r===j)));
  for(let j=0;j<t;j++)cols.push(Array.from({length:N+1},(_,r)=>r<j?0:mod(choose(N-j,r-j)*pow(P-h,r-j))));
  cols.push(Array.from({length:N+1},(_,r)=>+(r===H)));
  insist(pivots(cols,N+1).filter(Boolean).length===H+1,'missing one-past obstruction');onePast++;
 }
}
// Chart-free mathematical input: exponent words enumerate literal bracket products.
// Evaluate at deterministic affine spinors for lower rank; bracket products are actual invariants.
function brackets(d){
 const out=[];
 function rec(i,st,ed){
   if(i===6){if(!st.length)out.push(ed);return}
   for(let k=0;k<=Math.min(st.length,d[i]);k++){
    const ss=st.slice(0,st.length-k),ee=ed.slice();
    for(let j=0;j<k;j++)ee.push([st[st.length-1-j],i]);
    for(let j=k;j<d[i];j++)ss.push(i);
    if(ss.length<=d.slice(i+1).reduce((a,b)=>a+b,0))rec(i+1,ss,ee);
   }
 }
 rec(0,[],[]);return out;
}
function count(d){
 // independent weight-0 minus weight-2 character coefficient, no diagram used
 let a=[1];
 for(const k of d){const b=new Array(a.length+k).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<=k;j++)b[i+j]+=a[i];a=b;}
 const m=d.reduce((x,y)=>x+y,0)/2;return a[m]-(a[m-1]||0);
}
const cross=(a,b)=>a.slice(0,2).some(x=>b.slice(0,2).includes(x));
function deg(d,E){const z=d.slice();for(const [i,j,m] of E){z[i]-=m;z[j]-=m}return z;}
const dd=[12,12,12,12,11,11], sp=[0,1].flatMap(i=>[2,3,4,5].map(j=>[i,j,11])), chord=[2,3,10], center=[0,1,10];
const edges=[...sp,chord,center], ns=edges.map(e=>count(deg(dd,[e])));
const base=ns.slice(0,8).reduce((x,y)=>x+y,0)-sp.flatMap((e,i)=>sp.slice(i+1).filter(f=>!cross(e,f)).map(f=>count(deg(dd,[e,f])))).reduce((x,y)=>x+y,0);
const inr=sp.filter(e=>!cross(e,chord));
const over=inr.reduce((x,e)=>x+count(deg(dd,[e,chord])),0)-inr.flatMap((e,i)=>inr.slice(i+1).filter(f=>!cross(e,f)).map(f=>count(deg(dd,[e,f,chord])))).reduce((x,y)=>x+y,0);
const main=base+ns[8]-over, ext=main+ns[9]-count(deg(dd,[center,chord]));
const nRows=ext+75;
function makeSamples(seed){
 return Array.from({length:nRows},()=>Array.from({length:6},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>3)%P;}));
}
function sampleRank(seed){
 const rows=makeSamples(seed).map(a=>a.map((v,i)=>a.map((w,j)=>mod(w-v))));
 const cols=[], stops=[];
 for(let i=0;i<edges.length;i++){
   const e=edges[i], r=brackets(deg(dd,[e]));
   insist(r.length===ns[i],'literal diagram and independent dimension differ');
   const [a,b,m]=e;
   const factor=rows.map(A=>pow(A[a][b],m));
   for(const D of r)cols.push(rows.map((A,i)=>D.reduce((v,[x,y])=>mod(v*A[x][y]),factor[i])));
   if(i>=7)stops.push(pivots(cols,rows.length).filter(Boolean).length);
 }
 insist(JSON.stringify(stops)===JSON.stringify([base,main,ext]),'literal rank differs from theorem');
 return stops;
}
const result={merged:{normalizedGerms:weighted,rationalNumeratorCoefficientChecks:checks,onePastControls:onePast},fixture:{deg:dd,h:3,individualAnchor:2,mergedMargin:4,dimensions:ns,overlap:over,expected:[base,main,ext],rows:nRows,observed:[sampleRank(20261214),sampleRank(9322601)]}};
console.log(JSON.stringify(result));
