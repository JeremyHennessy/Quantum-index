// Supplemental numerical diagnostics for the exact multi-seam proofs.
const yes=(x,label)=>{if(!x)throw Error(label);};
let budgets=0,patternChecks=0,operatorChecks=0;
const c=5*Math.PI**2/64,C=5*Math.PI**2/16,t=(1+c)/2,logA=-1.5*Math.log(1-t);
const L=(logA+Math.log(2))/t;
const M=Math.max((2*(C*L+logA+Math.log(16)))/(t-c),(Math.PI**2*L/4+logA+Math.log(64))/t);
for(let k=1;k<=500;k++){
  yes(k*(logA-t*L)<-Math.log(2)+1e-12,"unmodified-side core");
  yes(Math.log(2)+k*(C*L+logA-(t-c)*M/2)<-Math.log(8)+1e-12,"HS tail");
  yes(Math.log(4)+k*(Math.PI**2*L/4+logA-t*M)<-Math.log(16)+1e-12,"tilted tail");budgets+=3;
}
for(const beta of [.5,1,2,4,8,16,32]){
  const n=4096,J=80,cj=new Array(J+1).fill(0);
  for(let i=0;i<=n;i++){
    const th=Math.PI*i/n,wt=(i===0||i===n?1:i%2?4:2)*Math.exp(beta*(Math.cos(th)-1))*Math.sin(th);
    for(let j=0;j<=J;j++)cj[j]+=wt*Math.sin((j+1)*th);
  }
  const w=cj.map((v,j)=>(v/(cj[0]*(j+1)))**4),th=Math.acos(1-1/beta);
  const chi=w.map((_,j)=>Math.sin((j+1)*th)/Math.sin(th));
  const z=w.reduce((a,x,j)=>a+x*(j+1)**2,0);
  const k01=w.reduce((a,x,j)=>a+x*(j+1)*chi[j],0)/z;
  const k11=w.reduce((a,x,j)=>a+x*chi[j]**2,0)/z;
  const r=k01/Math.sqrt(k11);
  yes(r>0&&r<1,"strict matching defect");operatorChecks++;
  for(let k=2;k<=100;k+=2){
    const x=r**k, rho=(1-x)/(1+x);
    const d=k11**(k/2), e=k01**k;
    yes(Math.abs((d-e)/(d+e)-rho)<2e-14,"two coherent pattern eigenvalue");
    const ts=Array.from({length:k},(_,j)=>((17*j+5*k)%97)/101);
    const u=ts.reduce((v,a,i)=>i%2?v+a:v,0),v=ts.reduce((x,a,i)=>i%2?x:x+a,0);
    yes(Math.log((Math.exp(u)+Math.exp(v))/2)<=-1.5*ts.reduce((x,a)=>x+Math.log1p(-a),0),"joint moment countercontrol");
    patternChecks+=2;
  }
}
console.log(JSON.stringify({budgets,patternChecks,operatorChecks}));