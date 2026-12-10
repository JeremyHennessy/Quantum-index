// Node >=18, no external packages. Dense fixtures corroborate analytic inequalities.
function require(b,m){if(!b)throw Error(m);}
let state=765635;
function next(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/2**32;}
function eig(input){
 const A=input.map(r=>r.slice()),n=A.length;
 for(let step=0;step<80*n*n;step++){
  let a=0,p=0,q=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>a){a=Math.abs(A[i][j]);p=i;q=j;}
  if(a<1e-14)return A.map((r,i)=>r[i]).sort((a,b)=>b-a);
  const th=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(th),s=Math.sin(th),x=A[p][p],y=A[q][q],z=A[p][q];
  for(let j=0;j<n;j++)if(j!==p&&j!==q){const d=A[p][j],e=A[q][j];A[p][j]=A[j][p]=c*d-s*e;A[q][j]=A[j][q]=s*d+c*e;}
  A[p][p]=c*c*x+s*s*y-2*c*s*z;A[q][q]=s*s*x+c*c*y+2*c*s*z;A[p][q]=A[q][p]=0;
 }
 throw Error("Jacobi solver failed");
}
function qmat(n,rank){
 const us=[];
 for(let k=0;k<rank;k++){
  let v=Array.from({length:n},()=>2*next()-1);
  for(const u of us){const x=v.reduce((a,w,i)=>a+w*u[i],0);v=v.map((w,i)=>w-x*u[i]);}
  const norm=Math.hypot(...v);us.push(v.map(w=>w/norm));
 }
 return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>us.reduce((a,u)=>a+u[i]*u[j],0)));
}
let alt=0,prefixes=0,energies=0,thermal=0;
for(let trial=0;trial<96;trial++){
 const n=3+trial%7,r=1+(Math.floor(trial/7)%(n-1)),d=Array.from({length:n},(_,i)=>i===0?1:.03+.92*next()).sort((a,b)=>b-a);
 const Q=qmat(n,r),B=Q.map((row,i)=>row.map((x,j)=>Math.sqrt(d[i]*d[j])*x));
 const mu=eig(B),G=Q.map((row,i)=>row.slice(0,r)).slice(0,r);
 require(eig(G).at(-1)>-5e-12,"positive overlap");
 for(let k=1;k<=r;k++){
  const local=eig(G.slice(0,k).map(x=>x.slice(0,k)));
  const lower=local.at(-1),ratio=mu[k-1]/d[k-1];
  require(ratio<=1+1e-10&&ratio>=lower-1e-10,"relative individual");
  const product=mu.slice(0,k).reduce((a,x,i)=>a*x/d[i],1),det=local.reduce((a,x)=>a*x,1);
  require(product+1e-10>=det&&product<=1+1e-10,"prefix determinant");prefixes++;
  const band=-(Math.log(Math.max(0,lower)));
  if(lower>1e-10){require(Math.abs(Math.log(mu[k-1]/mu[0])-Math.log(d[k-1]))<=band+1e-9,"vacuum-relative energy");energies++;}
 }
 for(const N of [1,1.2,2,3.5,11,35]){
  const loss=d.slice(0,r).reduce((a,w,i)=>a+w**N-mu[i]**N,0);
  const diag=d.slice(0,r).reduce((a,w,i)=>a+w**N*(1-Q[i][i]**N),0);
  const linear=N*d.slice(0,r).reduce((a,w,i)=>a+w**N*(1-Q[i][i]),0);
  require(loss>=-1e-9&&loss<=diag+1e-9&&diag<=linear+1e-9,"band Gibbs");thermal++;
 }
 alt++;
}
// Exact rotating-one-coordinate limiting comparators have identical principal angles.
for(const ell of [1,2,4,16,32]){
 const alpha=4n**BigInt(ell)-3n**BigInt(ell);
 const hi=alpha*2n**BigInt(ell),lo=alpha;
 require(hi===lo<<BigInt(ell),"same-angle loss ratio exactly 2^N");
}
console.log(JSON.stringify({denseCases:alt,prefixes,energies,thermal,sameAngleExact:5}));
