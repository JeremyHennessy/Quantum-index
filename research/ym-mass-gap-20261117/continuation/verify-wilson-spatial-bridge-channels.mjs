// Checks of compact bridge identities; quadrature is diagnostic, not a Wilson simulation.
const check=(x,m)=>{if(!x)throw Error(m)};
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=a=>[a[0],-a[1],-a[2],-a[3]], norm=a=>{const s=Math.hypot(...a);return a.map(x=>x/s)}, ad=(u,a)=>mul(mul(u,a),inv(u));
const dot=(a,b)=>a.reduce((s,x,n)=>s+x*b[n],0), q=(j)=>norm([Math.cos(j+.3),Math.sin(3*j+.7),Math.cos(5*j+1),Math.sin(7*j+1.2)]);
let geom=0,ratios=0,thermal=0,loop=0,unit=0;
for(let N of [8,12,16])for(let d=0;d<4;d++)for(let L=1;L<N;L++){
 for(let n=0;n<N;n++)for(let e=0;e<4;e++)for(let f=e+1;f<4;f++){
  const v=[1,1,1,1];v[d]=n;v[(d+1)%4]=2;
  const nex=i=>v.map((x,j)=>j===i?(x+1)%N:x);
  const inLine=([u,i])=>i===d&&u[d]<L&&u.every((x,j)=>j===d||x===(j===(d+1)%4?2:1));
  check([[v,e],[nex(e),f],[nex(f),e],[v,f]].filter(inLine).length<=1,"no face has two spanning links");geom++;
 }
}
for(const k of [0,.25,1,3,6,20,50]){
 let Z=0,c1=0,arr=Array(25).fill(0),mom=[0,0,0,0];
 const b=[0,.3,-.7,.4];
 for(let i=0;i<2048;i++){
  const s=Math.PI*(i+.5)/2048,x=Math.cos(s),y=Math.sin(s),z=Math.exp(k*(x-1))*y*y;
  Z+=z;c1+=x*z;
  for(let n=0;n<arr.length;n++)arr[n]+=z*Math.sin((n+1)*s)/((n+1)*y);
  for(let d=1;d<4;d++)for(let sg of [-1,1]){
   const v=[x,0,0,0];v[d]=sg*y;const u=ad(v,b);for(let a=0;a<4;a++)mom[a]+=z*u[a]/6;
  }
 }
 for(let i=0;i<4;i++){check(Math.abs(mom[i]/Z-b[i]*arr[2]/Z)<3e-12,"adjoint Haar moment");thermal++;}
 if(k>0)check(Math.abs(arr[2]/Z-(1-4*c1/(k*Z)))<5e-12,"adjoint Bessel recurrence");
 for(let n=1;n<arr.length;n++){
  check(arr[n]/Z<=Math.exp(-n*Math.asinh(k?1.5/k:Infinity))+2e-12,"Bessel upper bound");ratios++;
 }
 for(let j=1;j<=25;j++){
  const A=q(j),B=q(2*j+2),M=q(3*j+2),U=q(4*j+2);
  const exact=mul(mul(A,U),mul(B,inv(U)))[0],b0=[0,...B.slice(1)];
  check(Math.abs(exact-(A[0]*B[0]-dot([0,...A.slice(1)],ad(U,b0))))<3e-15,"singlet + adjoint");
  for(let a=1;a<4;a++)check(Math.abs(dot(ad(M,b0),ad(M,b0))-dot(b0,b0))<2e-15,"unitary product");unit++;
 }
}
for(let j=1;j<300;j++){
 const X=q(j),P=q(2*j+3),Q=q(3*j+7),w=dot(X,P),v=dot(X,Q),D=1-w,F=1-v,R=1-dot(P,Q);
 check(Math.abs(dot(P,Q)-w*v-(D+F-R-D*F))<2e-15,"deformed loop and signs");loop++;
}
console.log({geom,ratios,thermal,loop,unit});
