// Gamma energy-polynomial identities (exact) and independent finite quadrature
// for bounded toy magnetic distributions, not a gauge-theory eigensolver.
const ok=(b,s)=>{if(!b)throw Error(s)};
const C=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r;};
const fact=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x;};
const sg=n=>n%2?-1n:1n;
let exactGram=0,exactInv=0,exactTail=0;
for(const a of [3,4,5,7,10,18,27]){
 for(let n=0;n<=12;n++){
  let sum=0n;
  for(let j=1;j<=n;j++)sum+=sg(j)*C(n+a-1,n-j)*C(a+j-2,j-1);
  ok(sum===(n===0?0n:-1n),"inverse temperature detector");
  exactInv++;
 }
 for(let m=0;m<=10;m++)for(let n=0;n<=10;n++){
  let sum=0n;
  for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
   sum+=sg(i+j)*C(m+a-1,m-i)*C(n+a-1,n-j)*C(i+j,i)*C(a+i+j-1,i+j);
  }
  ok(sum===(m===n?C(n+a-1,n):0n),"Laguerre Gram");
  exactGram++;
 }
 // T_d = (a-1)*(d+1)!*(a-3)!/(a+d-1)!.
 const tail=d=>[BigInt(a-1)*fact(d+1)*fact(a-3),fact(a+d-1)];
 for(let d=0;d<=13;d++){
  const [p,q]=tail(d),[r,s]=tail(d+1),u=C(a+d,d+1);
  ok((p*s-r*q)*u===q*s,"exact tail telescoping");
  if(d===0)ok(p*BigInt(a-2)===q,"total variance");
  exactTail++;
 }
}
function demo(a, support, weights, z){
 const m0=support.reduce((s,x,i)=>s+x*weights[i],0);
 const V0=support.reduce((s,x,i)=>s+(x-m0)**2*weights[i],0);
 const gg=Number(fact(a-1)), zz=support.reduce((s,x,i)=>s+weights[i]*Math.exp(-z*x),0);
 const powers=[0,0,0], mixed=[0,0];let quad=0;
 const n=48000,step=36/n;
 for(let j=0;j<=n;j++){
  const x=j*step, sw=j===0||j===n?1:j%2?4:2;
  let d=0, v=0;
  for(let i=0;i<support.length;i++){
   const w=weights[i]*Math.max(0,x-z*support[i])**(a-1);
   d+=w;v+=w*support[i];
  }
  if(!d)continue;
  const w=sw*step/3*d*Math.exp(-x)/(gg*zz), r=(v/d-m0)/z;
  for(let k=0;k<3;k++)powers[k]+=w*x**k;
  mixed[0]+=w*r;mixed[1]+=w*x*r;quad+=w*r*r;
 }
 ok(Math.abs(powers[0]-1)<2e-7,"thermal convolution normalization");
 const v=powers[2]-powers[1]**2/powers[0],c=mixed[1]-mixed[0]*powers[1]/powers[0];
 const independent=quad-mixed[0]**2/powers[0]-c*c/v;
 const expected=V0**2*2/(a*(a-2));
 return [independent,expected];
}
let quadratures=0,out=[];
for(const a of [3,4,5,7])for(const [x,w] of [[[0,1],[.4,.6]],[[0,.3,1.5],[.25,.40,.35]]]){
 const [p,t]=demo(a,x,w,.04), [q,u]=demo(a,x,w,.0025);
 ok(u===t&&Math.abs(q-t)<Math.abs(p-t)&&Math.abs(q/t-1)<.072,"independent small-z affine residual");
 quadratures+=2;
 out.push([a,q/t]);
}
// Independent binomial raw moments of Gamma plus a nonconstant two-point Y.
let quadraticCases=0;
for(const a of [3,4,8,16])for(const b of [.2,1.0,1.9,2.4])for(const p of [.1,.25,.5,.8]){
 const A=k=>{let s=0;for(let j=0;j<=k;j++){let g=1;for(let i=0;i<k-j;i++)g*=a+i;s+=Number(C(k,j))*g*(j===0?1:p*b**j);}return s;};
 const Y=k=>{let s=0;for(let j=0;j<=k;j++){let g=1;for(let i=0;i<k-j;i++)g*=a+i;s+=Number(C(k,j))*g*p*b**(j+1);}return s;};
 const mu=A(1), a2=A(2)-mu**2, a3=A(3)-3*mu*A(2)+2*mu**3;
 const a4=A(4)-4*mu*A(3)+6*mu**2*A(2)-3*mu**4;
 const rawYdet=Y(2)-2*mu*Y(1)+mu**2*Y(0)-a2*Y(0)-a3/a2*(Y(1)-mu*Y(0));
 const v=p*(1-p)*b**2, w=p*(1-p)*(1-2*p)*b**3, k4=p*(1-p)*(1-6*p*(1-p))*b**4;
 ok(Math.abs(rawYdet-a*(w-2*v)/(a+v))<1e-8,"independent quadratic numerator");
 ok(Math.abs(a4-a2*a2-a3*a3/a2-(6*a+k4+2*(a+v)**2-(2*a+w)**2/(a+v)))<1e-7,"independent quadratic norm");
 if(b<2)ok(rawYdet<0,"bounded-range analytic sign");
 quadraticCases++;
}
console.log(JSON.stringify({quadraticCases,exactGram,exactInv,exactTail,quadratures,smallZRatios:out}));

