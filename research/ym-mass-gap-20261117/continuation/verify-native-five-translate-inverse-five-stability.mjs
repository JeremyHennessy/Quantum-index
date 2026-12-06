const ok=(x,msg)=>{if(!x)throw Error(msg);};
let cnt=0, bound=0, shifts=0, neg=0;
for(let m=2;m<=64;m++)for(let seed=1;seed<=24;seed++){
 const v=Array.from({length:m+1},(_,j)=>BigInt((23*j*j+31*j*seed+17*seed*seed)%47-23));
 // v[j] is the total weight at absolute radius j, split over its two signs.
 const moment=k=>v.reduce((s,x,j)=>s+x*BigInt(j)**BigInt(k),0n);
 const M=BigInt(m),s=(M+1n)/2n,m2=M*M,s2=s*s;
 const d=s2*m2*(m2-s2);
 const bs=m2*(m2*moment(2)-moment(4)), bm=s2*(moment(4)-s2*moment(2)), b0=d*moment(0)-bs-bm;
 ok(d>0n && 2n*s>=M && 3n*s<=2n*M,"bounded stencil");
 for(const k of [0,2,4]) {
  const K=BigInt(k);
  ok(b0*0n**K+bs*s**K+bm*M**K===d*moment(k), "exact moment matching");cnt++;
 }
 const L=v.reduce((z,x)=>z+Math.abs(Number(x)),0);
 const q=[b0,bs,bm].map(x=>Number(x)/Number(d));
 ok(q.reduce((a,x)=>a+Math.abs(x),0)<=20*L,"bounded signed coefficient norm");
 for(const z of [-8,-5,-1,-0.3,-0.1,0,0.08,0.25,0.75,2.45,5.5,9]){
  const w=v.reduce((x,y,j)=>x+Number(y)*Math.cosh(z*j/m),0);
  const c=q[0]+q[1]*Math.cosh(z*Number(s)/m)+q[2]*Math.cosh(z);
  const en=Math.min(Math.abs(z)**6,1)*Math.exp(2*Math.abs(z));
  ok(Math.abs(w*w-c*c)<=450*L*L*en+1e-8*(1+L*L),"absolute square error");bound++;
 }
}
for(const a of [0.03,0.13,0.4])for(let m=2;m<=14;m++)for(let g=m+1;g<=m+5;g++)for(let h=m+1;h<=m+5;h++){
 const d=3,N=2*(g+h+d),l=0.85,r=0.96,w=Math.log(r/l)/a,z=1+r**N+l**N;
 for(let j=-m;j<=m;j++){
  const value=(l**(g+j)*r**(h-j))**2/z;
  const base=(l**g*r**h)**2/z;
  ok(Math.abs(value-base*Math.exp(-2*a*j*w))<6e-15,"same length shifted trace");shifts++;
 }
}
for(let k=6;k<=22;k++){
 const x=2**(-k);
 const W=Math.cosh(x), Q=(1+W*W)/2;
 const WminusQ=-2*Math.sinh(x/2)**4; // -(cosh x-1)^2/2
 const high=Math.abs(WminusQ)*(W+Q)/x**4;
 ok(Math.abs(high-0.25)<0.0001,"nonzero three-point fourth coefficient");neg++;
}
console.log({exactMomentChecks:cnt,absoluteEnvelopeChecks:bound,samePeriodShiftChecks:shifts,threePointControls:neg});
