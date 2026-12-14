// Run with: node verify-paper-i-one-seam-balanced-2026-12-14.mjs
// Exact rational fingerprints and direct, independent mixed-basis checks.
const assert=(v,s)=>{if(!v)throw Error(s)};
const eps=3e-12, add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const scale=(a,r)=>[a[0]*r,a[1]*r], norm=a=>Math.hypot(...a);
const phase=x=>[Math.cos(x),Math.sin(x)];
const sq=x=>x*x;
const prod=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((z,a,k)=>z+a*b[k][j],0)));
const tr=m=>m.reduce((s,r,i)=>s+r[i],0);
const transp=m=>m[0].map((_,j)=>m.map(r=>r[j]));
const pwr=(a,b)=>a===0?0:Math.pow(a,b);
const word=(vals,vec,F,G,n,u)=>{
    const U=transp(vec), f=prod(prod(U,F),vec),g=prod(prod(U,G),vec);
    const Z=vals.reduce((acc,x)=>acc+pwr(x,2*n),0);
    let z=[0,0];
    for(let i=0;i<vals.length;i++)for(let j=0;j<vals.length;j++)
        if(vals[i]>0&&vals[j]>0)z=add(z,scale(phase(u*(Math.log(vals[i])-Math.log(vals[j]))),pwr(vals[i]*vals[j],n)*f[i][j]*g[j][i]/Z));
    return z;
};
const I=[[1,0],[0,1]], F=[[0,1],[1,0]], G=[[1,0],[0,-1]];
let matrixChecks=0, wordChecks=0, sharpChecks=0, dilutionChecks=0;
for(const x of [0.13,0.5,0.91,0.999]){
  for(const e of [0.00003,0.07,0.4,0.9]){
    const a=[1,x], c=1-e+x*e, B=[[Math.sqrt((1-e)/c),-Math.sqrt(x*e/c)],[-Math.sqrt(x*e/c),-Math.sqrt((1-e)/c)]];
    for(const N of [2,4,12,48]){
      const n=N/2,z=1+x**N,zc=c**N,p=(e+(1-e)*x**N)/z,d=1-zc/z;
      assert(p<=d+eps&&d<=N*p+eps,'single occupancy and repeated partition');
      const cross=c**n*(sq(B[0][0])+x**n*sq(B[1][0]));
      assert(cross>=zc-eps,'independent mixed cross trace');
      const m=2-2*cross/Math.sqrt(z*zc),mmax=2*(1-Math.sqrt(zc/z));
      assert(m>=-eps&&m<=mmax+eps,'normalized affinity');
      matrixChecks++;
      for(const u of [0,0.37*n,1.7*n]){
        // Direct source matrix elements in each spectral basis, not a norm-product test.
        for(const [f,g] of [[F,I],[F,F],[F,G],[G,F]]){
          const ac=word(a,I,f,g,n,u),cc=word([c,0],B,f,g,n,u);
          const dd=norm(add(ac,scale(cc,-1)));
          assert(dd<=Math.min(2,2*Math.hypot(1,u/n)*Math.sqrt(Math.max(0,mmax)))+eps,'signed word comparison');
          wordChecks++;
        }
      }
    }
  }
}
for(const N of [12,24,48,72,96]){
  const e=2**(-N),c=1-e/2,Z=1+e+0.25,p=e*(2-e)/Z;
  // An extra unaffected eigenvalue 4^(-1/N) fixes an original physical gap log(4)/B.
  const mu=4**(-1/N),zp=c**N+0.25;
  const signal=(c**N/zp)*Math.sqrt(2*e*(1-e))/c;
  assert(c>mu&&N*p<1&&signal/Math.sqrt(p)>0.85,'exponential family, nonzero stationary rotation');
  assert(signal/(N*p)>2,'linear occupancy does not suffice');
  const error=1-zp/Z;
  const estimate=2*Math.sqrt(2*error/(1+Math.sqrt(1-error)));
  if(error>0&&N<=24)assert(signal<=estimate+eps,'gapped case retained in bound');
  sharpChecks++;
}
for(const m of [1,10,100,1000,10000,100000]){
  const p=2/(m+6), d=1-(1+m/4)/(1+1/2+m/4);
  assert(Math.abs(d-p)<eps&&p<=2/m,'exact dilution without retaining the light state');
  dilutionChecks++;
}
const M=[[2n,1n],[1n,2n]], K4=[[4n,0n],[0n,1n]], KH2=[[2n,0n],[0n,1n]];
const mm=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((z,a,k)=>z+a*b[k][j],0n)));
const A4=mm(mm(M,K4),M), H4=mm(mm(KH2,mm(M,M)),KH2);
const A16=mm(A4,A4), H16=mm(H4,H4);
assert(A16[0][0]===389n&&H16[0][0]===464n,'site and kinetic midpoint differ');
assert(A16[0][0]+A16[1][1]===553n&&H16[0][0]+H16[1][1]===553n,'same denominator');
console.log(JSON.stringify({status:'PASS',matrixChecks,wordChecks,sharpChecks,dilutionChecks,exactRational:['389/553','464/553']}));
