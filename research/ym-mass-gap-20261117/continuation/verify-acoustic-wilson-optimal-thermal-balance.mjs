let checks=0;const ok=(t,m)=>{if(!t)throw Error(m);checks++};
function study(h,N,g){
 const all=Array.from({length:h-1},(_,i)=>{
  const z=4*g*Math.sin(Math.PI*(i+1)/(2*h))**2,x=2*Math.asinh(Math.sqrt(z)/2),q=Math.exp(-N*x);
  return {z,x,q,d:-Math.expm1(-N*x),v:Math.tanh(x/2),s:0};
 });
 const a=N/h,max=Math.min(35,Math.PI/a),bins=256;let Z=0;
 for(let i=1;i<=bins;i++){
  const t=(i-.5)*max/bins,S=4*Math.sin(t*a/2)**2;
  let weight=Math.log(S);
  for(const m of all)weight-=Math.log1p(m.q*S/m.d**2);
  const u=Math.exp(weight);Z+=u;
  for(const m of all)m.s+=u*m.d**2/(m.d*m.d+m.q*S);
 }
 let W0=0,W1=0,W2=0;
 for(const m of all){
  const G=(2+4*m.s/Z)/m.d**2;
  m.w=m.q*m.v*m.v*G/(256*m.x**5*(h-1));W0+=m.w;W1+=m.w*m.z;W2+=m.w*m.z*m.z;
  ok(G>=2/m.d**2&&G<=(6+1e-12)/m.d**2,"positive twist bounds");
 }
 const d=W1/W0, opt=all.reduce((s,m)=>s+m.w*(m.z-d)**2,0),gain=W1*d;
 ok(Math.abs(opt+gain-W2)<1e-11*W2,"orthogonal residual budget");
 for(const dd of [-2*d,-d,0,d/2,3*d,10*d]){
  const J=all.reduce((s,m)=>s+m.w*(m.z-dd)**2,0);
  ok(Math.abs(J-opt-W0*(dd-d)**2)<2e-11*J,"independent residual at other tuning");
 }
 return [N*N*opt,N*N*gain,h*h*d];
}
const out=[];
for(const g of [2,3,5])for(const N of [2,4,8]){
 const a=study(512,N,g),b=study(4096,N,g),slope=(b[0]-a[0])/Math.log(8),target=3/(512*Math.PI*Math.sqrt(g));
 ok(Math.abs(slope/target-1)<.07,"optimized log slope");
 ok(Math.abs(b[1]/a[1]-1)<.08,"finite gain");
 ok(Math.abs(b[2]/a[2]-1)<.08,"fine tuning width scale");
 out.push({g,N,slope,target,gain:b[1],scaledTune:b[2]});
}
console.log({checks,out});
