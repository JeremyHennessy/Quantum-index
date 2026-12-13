// Separate finite checks. Relative inertia retains tiny magnetic transfer eigenvalues
// without identifying them with the kinetic labels. Floating quadrature is not a rigorous limit.
const ok=(yes,msg)=>{if(!yes)throw Error(msg)};
const H=36,Q=384;
const s=Array.from({length:H},(_,j)=>Float64Array.from({length:Q},(_,k)=>Math.sin((j+1)*Math.PI*(k+.5)/Q)));
const theta=Float64Array.from({length:Q},(_,k)=>Math.PI*(k+.5)/Q);
const dot=(a,b,w)=>{let v=0;for(let k=0;k<Q;k++)v+=a[k]*b[k]*w[k];return 2*v/Q;};
let orth=0,norm=0,coeff=0,relative=0,clock=0,inertiaChecks=0;
function ls(beta,j){
 let t=1,h=1;for(let k=1;k<180;k++){t*=(beta/2)**2/(k*(j+k));h+=t;}
 let res=Math.log(h);for(let k=1;k<=j;k++)res+=Math.log(beta/2)-Math.log(k);return res;
}
function signs(G,logs,n,q) {
 const A=G.map(row=>Float64Array.from(row));
 for(let i=0;i<H;i++)A[i][i]-=q*Math.exp(logs[n]-logs[i]);
 let positive=0;
 for(let i=0;i<H;i++){
  const x=A[i][i]; if(x>0)positive++;
  ok(Number.isFinite(x)&&x!==0,"inertia nonzero pivot");
  for(let j=i+1;j<H;j++)for(let k=j;k<H;k++) A[j][k]-=(A[i][j]/x)*A[i][k];
 }
 return positive;
}
for(const gamma of [0.15,0.9,2.4,4]){
 const weight=Float64Array.from(theta,x=>Math.exp(gamma*Math.cos(x)));
 const readout=Float64Array.from(theta,(x,k)=>weight[k]*(4*Math.cos(x)**2-1));
 const basis=[],d=[];
 for(let n=0;n<H;n++){
  const v=s[n].slice();
  for(let j=0;j<n;j++){const c=dot(v,basis[j],weight);for(let k=0;k<Q;k++)v[k]-=c*basis[j][k];}
  d[n]=Math.sqrt(dot(v,v,weight));basis.push(Float64Array.from(v,x=>x/d[n]));
  if(n>3){
   const w=Float64Array.from(theta,x=>Math.exp(-gamma*Math.cos(x)/2)*Math.sin((n+1)*x+gamma*Math.sin(x)/2));
   for(const j of [0,n-2,n-1]){ok(Math.abs(dot(w,s[j],weight))<2e-11,"exact sine cancellation");orth++;}
   if(n>=12){ok(Math.abs(d[n]-1)<2e-9,"distance norm tail");norm++;}
  }
 }
 for(let n=0;n<H-2;n++){ok(Math.abs(dot(basis[n+2],basis[n],readout)-d[n+2]/d[n])<3e-11,"magnetic Gram source entry");coeff++;}
 const G=s.map(x=>s.map(y=>dot(x,y,weight)));
 for(const beta of [1.2,3,8,18]){
   const logs=s.map((_,n)=>4*(ls(beta,n+1)-ls(beta,1)));
   let mag=[];
   for(let n=13;n<=30;n++){
    let low=Math.exp(-gamma)/2,high=2*Math.exp(gamma);
    ok(signs(G,logs,n,low)>n&&signs(G,logs,n,high)<=n,"relative min-max brackets");
    for(let j=0;j<45;j++){let t=(low+high)/2;if(signs(G,logs,n,t)>n)low=t;else high=t;inertiaChecks++;}
    const q=(low+high)/2;mag[n]=logs[n]+Math.log(q);
    const QL=Math.exp(logs[n]-logs[n-1]),QR=Math.exp(logs[n+1]-logs[n]);
    const pin=Math.exp(gamma)*QR+2*Math.exp(3*gamma)*QL;
    ok(Math.abs(q-d[n]**2)<=pin+1e-9,"relative Schur price");relative++;
   }
   for(let n=15;n<=27;n++){
    const om=-mag[n+3]-mag[n]+mag[n+1]+mag[n+2];
    ok(om>0 && n*om>4.5 && n*om<9,"positive magnetic detuning in finite window");
    if(n>=22)ok(Math.abs(n*om-8)<3,"larger-label magnetic clock scale");clock++;
   }
 }
}
console.log({orth,norm,coeff,relative,clock,inertiaChecks});
