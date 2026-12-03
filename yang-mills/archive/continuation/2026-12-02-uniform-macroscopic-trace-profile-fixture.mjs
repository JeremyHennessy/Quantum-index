/* Analytic profile checks and positive shell integration; not a Wilson sampler. */
const assert=(a,msg)=>{if(!a)throw Error(msg);};
const choose=(n,k)=>{let v=1;for(let j=1;j<=k;j++)v=v*(n-j+1)/j;return v;};
const approx=(f,a,b,n=300)=>{let s=0;const d=(b-a)/n;for(let i=0;i<n;i++)s+=d*f(a+(i+.5)*d);return s;};
let checks=0;
for(let k=1;k<=12;k++)for(let i=1;i<=16;i++){
  const base=1+i/32, step=1/(k+1), atoms=Array.from({length:k+1},(_,j)=>[base+j*step,(-1)**j*choose(k,j)/2**k]);
  assert(atoms.reduce((v,[,a])=>v+a,0)===0,"zero plateau");
  const t=z=>Math.exp(-base*z)*(-Math.expm1(-step*z)/2)**k;
  for(const z of [2,2.25,2.5,2.75,3]){
    assert(Math.abs(t(z)-atoms.reduce((v,[s,a])=>v+a*Math.exp(-s*z),0))<1e-15,"fixed transform");
    checks++;
  }
  const positive=approx(z=>t(z)**2,2,3);
  assert(positive>0,"any nonzero profile sees a positive shell");
  for(const massRatio of [0,.25,.5,1]){
    const shell=approx(z=>z*z>massRatio?Math.sqrt(z*z-massRatio)*t(z)**2:0,2,3);
    assert(shell>=Math.sqrt(3)*positive*(1-1e-13)&&shell<=3*positive*(1+1e-13),"tangential radial shell lower");
    checks++;
  }
}
console.log(checks+" transform and tangential band checks passed");
