import assert from "node:assert/strict";
let seed=85150731;
function uniform(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return ((seed>>>0)+.5)/4294967296;}
function normal(){return Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform());}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), len=a=>Math.sqrt(dot(a,a));
const zero=()=>[0,0,0,0];
function bathLink(beta){
 for(;;){
   const g=[normal(),normal(),normal()], t=1-dot(g,g)/(2*beta);
   if(t<-1 || uniform()>Math.sqrt((1+t)/2))continue;
   const a=Math.sqrt((1-t*t)/dot(g,g));return [t,...g.map(x=>x*a)];
 }
}
function bath(k){
 const n=1800,end=Math.min(2*k,52);
 let z=0,x=0,y=0;
 for(let i=0;i<n;i++){
   const a=end*(i+.5)/n,w=Math.sqrt(a*(1-a/(2*k)))*Math.exp(-a);
   z+=w;x+=w*a;y+=w*a*a;
 }
 return [1-x/(k*z),(y/z-(x/z)**2)/(k*k)];
}
const rows=[],N=15000;
let exactGeometry=0;
for(const m of [2,3,6])for(const beta of [160,640]) {
 const dl=beta*m/2, tab=Array.from({length:65},(_,j)=>bath(dl*(1+j/64)));
 function at(k) {
   if(k<dl)return bath(k);
   const pos=(k/dl-1)*64,i=Math.max(0,Math.min(63,Math.floor(pos))),f=pos-i;
   return tab[i].map((a,j)=>a+(tab[i+1][j]-a)*f);
 }
 let ve=0,vi=0,gaugeE=0,gaugeI=0,h0=0,h2=0;
 for(let k=0;k<N;k++){
  const bs=Array.from({length:m},()=>bathLink(beta)), A=zero();
  for(const b of bs)for(let j=0;j<4;j++)A[j]+=b[j];
  const r=len(A),s=A.map(x=>x/r),[L,V]=at(beta*r),J=zero(),U=zero(),alt=zero();
  let ds=0,para=0;
  for(let i=0;i<m;i++){
   const b=bs[i],t=dot(b,s),d=1-t;ds+=d;para+=1-t*t;
   const alpha=i===0?1:(i===1?-1:0);
   for(let j=0;j<4;j++){
      const v=(s[j]-t*b[j])*L/2;J[j]+=v;U[j]+=alpha*v;
      alt[j]+=d*(b[j]-t*s[j])*L/2;
   }
  }
  const p=dot(J,s),u=dot(U,s),shift=J.map((x,i)=>x-p*s[i]);
  assert.ok(Math.abs(ds-(m-r))<1e-12&&Math.abs(p-L*para/2)<1e-12&&len(shift.map((x,i)=>x-alt[i]))<1e-12);
  exactGeometry++;
  const same=beta*V*p*p+L/r*dot(shift,shift);
  const diff=beta*V*u*u+L/r*Math.max(0,dot(U,U)-u*u);
  ve+=same;vi+=diff;
  const transverse=U.map((x,i)=>x-u*s[i]), debit=zero();
  for(const b of bs)for(let j=0;j<4;j++)debit[j]+=(s[j]*dot(transverse,b)-transverse[j]*dot(s,b))/r;
  assert.ok(len(debit.map((v,j)=>v+transverse[j]))<1e-12);
  gaugeE+=beta*V*p*p;gaugeI+=beta*V*u*u;
  const h=beta*(r*L-m);h0+=h;h2+=h*h;
 }
 const B=h2/N-(h0/N)**2, ratio=beta*vi/N,target=3/(2*m);
 assert.ok(Math.abs(B/(1.5*(m-1))-1)<.07);
 assert.ok(Math.abs(ratio/target-1)<(beta===160?.06:.035));
 const k=3*(m-1), g1=beta**3*gaugeE/N,t1=3*k*(k+2)/(8*m*m);
 const g2=beta**3*gaugeI/N,t2=9*(1-2/m)/(2*m*m);
 assert.ok(Math.abs(g1/t1-1)<.1);
 if(m===2)assert.ok(g2<1e-20);else assert.ok(Math.abs(g2/t2-1)<.1);
 rows.push({m,beta,sourceVariance:B,balancedBeta3Cost:beta**3*ve/N,signedBetaCost:ratio,target,gaugedBalanced:g1,gaugedBalancedLimit:t1,gaugedSigned:g2,gaugedSignedLimit:t2});
}
console.log(JSON.stringify({samples:N*6,geometricEqualities:exactGeometry,rows},null,2));
