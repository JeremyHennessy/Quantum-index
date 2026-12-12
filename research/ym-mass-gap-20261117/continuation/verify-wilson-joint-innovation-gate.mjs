// Node 24. Actual finite heat-bath matrix: no low-eigenmode assumption in fixture.
const ok=(a,s)=>{if(!a)throw Error(s)};
const seq=n=>Array.from({length:n},(_,i)=>i);
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
const close=(a,b,t,msg)=>ok(Math.abs(a-b)<=t,msg+" got "+a+" expected "+b);
function fixture(m,e){
 const I=1<<m, max=I-1,r=m-1, L=3*I, a=1-e*e;
 // h=0 bridge, h=1 positive well, h=2 negative well. All-plus bits are max.
 const x=(b)=>b&1?1:-1,z=e+2;
 const wg=(h,b)=>h===0?e/I:a**(m-pop(b^(h===1?max:max^1)))*(e*e)**pop(b^(h===1?max:max^1));
 const idx=(h,b)=>h*I+b,mu=Float64Array.from(seq(L),i=>wg(Math.floor(i/I),i%I)/z);
 close(mu.reduce((s,y)=>s+y,0),1,3e-14,"real normalizer");
 const htab=seq(I).map(b=>{const w=seq(3).map(h=>wg(h,b)),n=w.reduce((s,x)=>s+x);return w.map(y=>y/n);});
 const pplus=(h,j)=>h===0?.5:h===2&&j===0?e*e:a;
 const apply=f=>{
  const out=new Float64Array(L);
  for(let h=0;h<3;h++)for(let b=0;b<I;b++){
    const i=idx(h,b),v=f[i];let y=0;
    for(let k=0;k<3;k++)y+=htab[b][k]*(v-f[idx(k,b)]);
    for(let j=0;j<m;j++){const bit=1<<j,p=pplus(h,j);y+=(b&bit?1-p:p)*(v-f[idx(h,b^bit)]);}
    out[i]=y;
  }
  return out;
 };
 let f=Float64Array.from(seq(L),i=>Math.floor(i/I)===0?x(i%I):Math.floor(i/I)===1?1:-1);
 for(let n=0;n<1000;n++){
  const v=apply(f); const p=f[idx(1,max)]-v[idx(1,max)]/(m+2);
  for(let i=0;i<L;i++)f[i]=(f[i]-v[i]/(m+2))/p;
 }
 const Af=apply(f),lambda=Af[idx(1,max)], norm=Math.sqrt(f.reduce((s,v,i)=>s+mu[i]*v*v,0));
 const G=(2-1/(1<<r))/m;
 const c=1/(1+G), expectedRate=c/I, expectedTop=c/(m*(1<<r));
 const odd=seq(L).reduce((s,i)=>Math.max(s,Math.abs(f[i]+f[idx([0,2,1][Math.floor(i/I)],(i%I)^1)])),0);
 const res=seq(L).reduce((s,i)=>Math.max(s,Math.abs(Af[i]-lambda*f[i])),0);
 ok(lambda>0 && norm>0.9,"real positive slow eigenmode");
 close(odd,0,2e-12,"odd sector");
 close(res,0,2e-12,"whole genuine generator residual");
 const walsh=b=>((m-pop(b))%2?-1:1);
 const top=seq(I).reduce((s,b)=>s+walsh(b)*f[idx(0,b)]/I,0);
 const J=Float64Array.from(seq(L),i=>i<I?walsh(i):0);
 const overlap=J.reduce((s,j,i)=>s+mu[i]*j*f[i]/norm,0);
 const mass=J.reduce((s,j,i)=>s+mu[i]*j*j,0);
 close(mass,e/(2+e),2e-14,"exact source second moment");
 close(overlap,e*top/((2+e)*norm),2e-14,"real normalized source overlap");
 let checks=0;
 for(let j=0;j<m;j++)for(let b=0;b<I;b++){
  close((J[idx(0,b)]+J[idx(0,b^(1<<j))])/2,0,0,"each marginal innovation");
  checks++;
 }
 // In an all-orders projected source the ratio to an imagined t^-m L2 bound
 // already diverges at m=2. The fixed bounded source disproves t^-4.
 const t=1/e,spec=overlap**2*Math.exp(-2*lambda*t);
 return {m,e,lambda,rateRel:lambda/(e*expectedRate),topRel:top/expectedTop,norm,res,checks,
        boundedFourthRatio:spec*(1+t)**4,scaledOrderRatio:spec*(1+t)**m/mass,
        exponentialSecondRatio:spec*(1+t)**2*Math.log(1/e)**2,analyticExpMoment:1+(1-e)/(2+e)};
}
const rows=[];
for(let m=2;m<=7;m++){
 let previous=null;
 for(const k of [5,7,9,11,13,15,20]){
  const q=fixture(m,2**(-k));
  if(previous&&k>=11)ok(q.boundedFourthRatio>previous.boundedFourthRatio&&q.scaledOrderRatio>previous.scaledOrderRatio&&q.exponentialSecondRatio>previous.exponentialSecondRatio,"predicted growth");
  if(k===20){
   close(q.rateRel,1,.003,"boundary rate asymptotic");
   close(q.topRel,1,.01,"bridge top Walsh asymptotic");
  }
  ok(q.analyticExpMoment<1.5,"uniform exponential moment at rate one");
  rows.push(q);previous=q;
 }
}
// Independent direct Walsh verification of the limiting Dirichlet solution.
let bridgeChecks=0;for(let r=1;r<=8;r++){
 const N=1<<r,bits=seq(N);
 const sign=(s,y)=>(pop(s&(y^(N-1)))%2?-1:1);
 const g=bits.map(y=>bits.reduce((s,k)=>s+sign(k,y)/(1+pop(k)),0)/N);
 const c=1/(1+g[N-1]),b=g.map(q=>c*q);
 for(const y of bits){
  const L=b[y]+seq(r).reduce((s,j)=>s+(b[y]-b[y^(1<<j)])/2,0)+(y===N-1?b[y]:0);
  close(L,y===N-1?1:0,2e-13,"direct bridge equation");bridgeChecks++;
 }
 close(bits.reduce((s,y)=>s+b[y]*sign(N-1,y),0)/N,c/(N*(r+1)),1e-14,"top Walsh coefficient");
}
// The joint form accounting is sharp in its m cost on a true conditional product.
// Draw coefficients in the full Walsh basis to compare both sides of the form bound.
let productChecks=0;for(let m=1;m<=11;m++){
 const N=1<<m,g=seq(m).map(j=>1+(j+1)/9),gSum=g.reduce((s,x)=>s+x);
 for(let k=0;k<12;k++){
  const a=seq(N).map(i=>Math.sin(1+k+(i+2)*.71)),dual=seq(N).map(i=>i===N-1?1+(k+2)/7:0);
  const energy=a.reduce((s,v,i)=>s+v*v*g.reduce((w,h,j)=>w+((i&(1<<j))?h:0),0),0);
  const left=a.reduce((s,v,i)=>s+v*dual[i],0)**2;
  ok(left<=dual.reduce((s,x)=>s+x*x,0)/gSum*energy+1e-9,"product form");
  productChecks++;
 }
}
console.log(JSON.stringify({cases:rows.length,marginalChecks:rows.reduce((s,r)=>s+r.checks,0),bridgeChecks,productChecks,
 smallest:rows.filter(r=>r.e===2**-20).map(({m,rateRel,topRel,scaledOrderRatio,boundedFourthRatio,exponentialSecondRatio,res})=>({m,rateRel,topRel,scaledOrderRatio,boundedFourthRatio,exponentialSecondRatio,res}))}));
