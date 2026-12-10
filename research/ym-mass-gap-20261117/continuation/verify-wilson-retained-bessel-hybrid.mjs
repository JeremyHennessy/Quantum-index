import assert from "node:assert/strict";

let exact=0, numerical=0;
const eq=(x,y)=>{assert.equal(x,y);exact++;};
const ok=x=>{assert.ok(x);numerical++;};
// Synthetic, exact rational single-factor reparametrization; the Bessel
// roots used below are checked numerically, not identified by this fixture.
for(let n=2n;n<28n;n++)for(let a=1n;a<n;a++)for(let k=-11n;k<=11n;k++){
 const d=11n, an=(n-a)**2n, ad=4n*n*a;
 const leftNum=an*2n*d+ad*(k+d),leftDen=(an+ad)*2n*d;
 const rightNum=(n*n+a*a)*d+2n*n*a*k,rightDen=(n+a)**2n*d;
 eq(leftNum*rightDen,rightNum*leftDen);
}
function J1(x) {
 const N=Math.max(1100,2*Math.ceil(x*12)), dx=Math.PI/N;
 let s=Math.cos(0)+Math.cos(Math.PI-x*Math.sin(Math.PI));
 for(let j=1;j<N;j++){const t=j*dx;s+=(j%2?4:2)*Math.cos(t-x*Math.sin(t));}
 return s*dx/(3*Math.PI);
}
const roots=[];
for(let k=1;k<=31;k++){
 let x=Math.PI*(k+.25)-.24,y=Math.PI*(k+.25)+.07;
 let vx=J1(x),vy=J1(y);ok(vx*vy<0);
 for(let j=0;j<42;j++){const m=(x+y)/2,vm=J1(m);if(vm*vx<=0){y=m;vy=vm;}else{x=m;vx=vm;}}
 const r=(x+y)/2;ok(Math.abs(J1(r))<2e-12);roots.push(r);
}
function logZ(y,A) {
 if(y===0)return [0,A/2,-A*A/12];
 let v=1,s=1,u=0,w=0;
 for(let k=1;k<2500;k++){
  v*=A*y/(k*(k+1));s+=v;u+=k*v;w+=k*(k-1)*v;
  if(k>Math.sqrt(A)&&v<s*1e-17)break;
 }
 return [Math.log(s),u/(s*y),(w/s-(u/s)**2)/y**2];
}
function low(y,B,rt){
 let a=0,d=0,e=0;
 for(const r of rt){const c=(B/r)**2;a+=Math.log1p(c*y);d+=c/(1+c*y);e-=c*c/(1+c*y)**2;}
 return [a,d,e];
}
function terms(t,M){
 const T=[1,t],d=[0,1],e=[0,0];
 for(let i=2;i<=M;i++){
  T[i]=2*t*T[i-1]-T[i-2];
  d[i]=2*T[i-1]+2*t*d[i-1]-d[i-2];
  e[i]=4*d[i-1]+2*t*e[i-1]-e[i-2];
 }
 return [T,d,e];
}
let errors=[];
for(const beta of [2,8,17,31]){
 const B=7*beta,A=B*B/4,N=768,M=36, rt=roots.slice(0,beta),hyb=Array(M+1).fill(0),pure=Array(M+1).fill(0);
 // Independent DCT of the direct I_1 positive-power series after computing
 // Bessel zeros by angular quadrature and bisection.
 for(let j=0;j<N;j++){
  const th=Math.PI*(j+.5)/N,t=Math.cos(th),y=(t+1)/2;
  const f=logZ(y,A)[0], g=low(y,B,rt)[0];
  for(let k=0;k<=M;k++){const c=Math.cos(k*th)*(k?2:1)/N;hyb[k]+=c*(f-g);pure[k]+=c*f;}
 }
 for(let k=1;k<=7;k++)ok(hyb[k]*((-1)**(k+1))>0);
 let eh=[0,0,0],ep=0;
 for(let i=0;i<=500;i++){
  const y=i/500,[T,d,e]=terms(2*y-1,M),x=logZ(y,A),z=low(y,B,rt);
  let H=z.slice(),p=0;
  for(let k=0;k<=M;k++){H[0]+=hyb[k]*T[k];H[1]+=2*hyb[k]*d[k];H[2]+=4*hyb[k]*e[k];p+=pure[k]*T[k];}
  for(let k=0;k<3;k++)eh[k]=Math.max(eh[k],Math.abs(H[k]-x[k]));
  ep=Math.max(ep,Math.abs(p-x[0]));
 }
 ok(eh[0]<2e-9);ok(eh[1]<2e-6);ok(eh[2]<5e-4);ok(ep>eh[0]*2||ep<2e-12);
 errors.push({beta,hybridError:eh,pureError:ep});
}
for(const beta of [4,8,16,36]){
 const W=E=>logZ(1-E/36,9*beta*beta)[0];
 const gap=W(1/beta)-(W(0)+W(2/beta))/2;
 ok(gap*beta>.00025&&gap*beta<.0009);
}
console.log(JSON.stringify({exact,numerical,errors}));
