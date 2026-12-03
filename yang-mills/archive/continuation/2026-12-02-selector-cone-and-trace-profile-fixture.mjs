// Numeric selector-angle and Fourier–Laplace profile checks.
let n=0;
for(const c of [.11,.4,.95,1.7])for(const u of [.012,.027,.083]){
 const th=2*Math.asin(u/2),th0=2*Math.asin(c/2);
 const gain=2*Math.sin((th0+th)/2)-c,m=gain/10;
 for(const t of [.999,.9998,1]){
  const tt=2*Math.asin((c-m)/2),x=Math.cos(tt)*Math.cos(th)-t*Math.sin(tt)*Math.sin(th);
  if(!(Math.sqrt(2-2*x)>c+m&&c-m<c))throw Error("marked cone");
  n++;
 }
}
const F=(s,E,k)=>s.reduce(([R,I],[w,t,x])=>[R+w*Math.exp(t*E)*Math.cos(k*x),I+w*Math.exp(t*E)*Math.sin(k*x)],[0,0]);
const p=[[.25,1,3],[.25,-1,3],[.5,0,-1]], q=[[.5,0,2],[.25,2,-1],[.25,-2,-1]];
for(const E of [1e-4,.001,.01,.03,.1])for(const z of [-1,-.34,0,.64,1]){
 const a=F(p,E,z*E),b=F(q,E,z*E), A=a[0]**2+a[1]**2,B=b[0]**2+b[1]**2;
 if(Math.abs(A-B)>40*E**2)throw Error("even profile difference");
 n++;
}
console.log(n+" cutoff-angle and low-frequency profile checks passed.");
