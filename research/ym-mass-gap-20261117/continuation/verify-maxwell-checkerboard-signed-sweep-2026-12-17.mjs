// Fourier check of actual checkerboard transitions and the signed-source Wick law.
const assert=(v,m)=>{if(!v)throw Error(m)};
const K=112;
const trig=Array.from({length:K},(_,i)=>Math.cos(2*Math.PI*(i+.5)/K));
const sweeps=[4,16,64,256,512], acc=sweeps.map(()=>[0,0,0]);
let modes=0;
for(const c2 of trig)for(const c3 of trig)for(const c4 of trig){
 const a=6-2*c2,b=2*(c3+c4),ratio=b/a,r=ratio**2,D=a*(1-r);
 assert(D>0&&Math.abs(D-(a*a-b*b)/a)<2e-13,"Schur");
 const innovation=1/a+b*b/(a*a*a);
 assert(Math.abs(1/D-(r*r/D+innovation))<2e-11,"stationarity");
 const d=(ratio-c3)**2,si=1-c3*c3, cross=(ratio-c3)*(ratio-c4);
 for(let j=0;j<sweeps.length;j++){
  const w=r**sweeps[j]/D;
  acc[j][0]+=w*(d+si);acc[j][1]+=w*(d-si);acc[j][2]+=w*cross;
 }
 modes++;
}
const constA=1/(3*(2*Math.PI)**1.5),constM=4*constA**2;
const rows=acc.map(([q,w,e],j)=>{
 const m=sweeps[j],d=q/K**3,t=w/K**3,x=e/K**3,cv=2*(d*d+t*t-2*x*x);
 return {m,scaledGradient:m**1.5*d,scaledSigned:m**3*cv};
});
assert(Math.abs(rows[3].scaledSigned/constM-1)<.12,"infrared scaling check");
console.log(JSON.stringify({modes,rows,constA,constM}));
