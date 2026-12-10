import assert from "node:assert/strict";
const N=12000, pi=Math.PI;
function bath(k) {
 let z=0,m=0,q=0;
 for(let i=0;i<N;i++){
  const u=pi*(i+.5)/N,c=Math.cos(u),w=Math.sin(u)**2*Math.exp(k*(c-1));
  z+=w;m+=w*c;q+=w*c*c;
 }
 return {scaled:2*z/N,mu:m/z,q:q/z};
}
function rows(k) {
 const points=[],tab=2400;
 for(let j=0;j<=tab;j++)points.push(bath(2*k*j/tab));
 let z=0, x=0, xx=0, h=0, hx=0, hh=0;
 const samples=[];
 for(let i=0;i<N;i++){
  const t=pi*(i+.5)/N, c=Math.cos(t), r=2*Math.cos(t/2);
  const j=Math.min(tab-1,Math.floor(r*tab/2)), f=r*tab/2-j;
  const m=(1-f)*points[j].mu+f*points[j+1].mu;
  const b=(1-f)*points[j].scaled+f*points[j+1].scaled;
  const w=Math.sin(t)**2*Math.exp(k*(r-2))*b, v=k*r*m/2;
  z+=w; x+=w*c; xx+=w*c*c; h+=w*v; hx+=w*v*c; hh+=w*v*v;
  const second=(1-f)*points[j].q+f*points[j+1].q;
  samples.push({a:2*k*Math.sin(t/2)**2,w,v,rate:k*Math.sin(t),variance:Math.max(0,second-m*m)});
 }
 const mean=h/z;
 const up=Array(N);let tail=0;
 for(let i=N-1;i>=0;i--){const s=samples[i], mass=s.w*(s.v-mean);up[i]=tail+mass/2;tail+=mass;}
 let low=0, norm=0, force=0;
 for(let i=0;i<N;i++){
   const s=samples[i], mass=s.w*(s.v-mean), J=s.a<3?-(low+mass/2):up[i];
   low+=mass;
   if (s.w===0) continue;
   const ratio=J*(pi/N)*s.rate/s.w, dx=2*s.a*(2*k-s.a);
   norm+=s.w*ratio**2/dx;
   force+=s.w*ratio**2/dx*s.a*s.variance;
 }
 return {x:x/z,xx:xx/z,cov:hx/z-(h/z)*(x/z),B:hh/z-(h/z)**2,norm:norm/z,force:force/z};
}
const detail=[];
for(const k of [2,8,24,75,150]){
 const b=bath(k), v=rows(k), ce=k*b.mu*(b.q-b.mu**2), qe=b.q**2+(1-b.q)**2/3;
 assert.ok(Math.abs(v.x-b.mu**2)<2e-7);
 assert.ok(Math.abs(v.xx-qe)<2e-7);
 assert.ok(Math.abs(v.cov-ce)<Math.max(4e-8,3e-5*ce));
 const d=(1-v.xx)/3;
 const norm=k*v.cov**2/(2*d*v.B);
 detail.push({beta:k,B:v.B,correlation:v.cov/Math.sqrt((v.xx-v.x**2)*v.B),tracePricePerStrip:norm,scaledNorm:k*v.norm,scaledForce:k**3*v.force});
}
assert.ok(Math.abs(detail.at(-1).tracePricePerStrip-1.5)<.05);
assert.ok(Math.abs(detail.at(-1).scaledNorm-3/16)<.012);
assert.ok(Math.abs(detail.at(-1).scaledForce-45/128)<.025);
let matrixChecks=0;
for(let n=1;n<=80;n++)for(let k=1;k<=7;k++){
 const M=Array.from({length:k},(_,i)=>Array.from({length:6*n},(_,j)=>((17*i+7*j+3*i*j)%31)-15));
 const tr=M.flat().reduce((s,e)=>s+e*e,0);
 const dd=M.reduce((s,row)=>s+Array.from({length:n},(_,i)=>Array.from({length:3},(_,a)=>(row[6*i+a]-row[6*i+3+a])**2).reduce((x,y)=>x+y,0)).reduce((x,y)=>x+y,0),0);
 assert.ok(dd<=2*tr);
 for(const row of M){const iso=Array.from({length:n},(_,i)=>Array.from({length:3},(_,a)=>(row[6*i+a]+row[6*i+3+a])**2).reduce((x,y)=>x+y,0)).reduce((x,y)=>x+y,0);
 assert.ok(iso>=0);}
 matrixChecks++;
}
console.log(JSON.stringify({compactQuadratures:detail,matrixChecks},null,2));
