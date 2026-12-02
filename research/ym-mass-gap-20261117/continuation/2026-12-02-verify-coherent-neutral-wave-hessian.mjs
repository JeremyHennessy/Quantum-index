import assert from 'node:assert/strict';
let count=0;const ck=x=>{assert.ok(x);count++;};
const q=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g+c*e+d*f-b*h,a*h+d*e+b*g-c*f];
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const I=x=>[Math.cos(x),Math.sin(x),0,0], J=x=>[Math.cos(x),0,Math.sin(x),0];
const plus=(a,b)=>a.map((x,i)=>x+b[i]);
const qp=(u,v)=>1-q(q(q(u,v),conj(u)),conj(v))[0];
const add=(A)=>A.reduce(plus,[0,0,0,0]);
for(const [t,L] of [[.2,64],[.1,128],[.05,256],[.025,512]])for(const harmonic of [1,2]){
 const lam=4*Math.sin(Math.PI*harmonic/L)**2, a=new Array(L).fill(0).map((_,i)=>Math.cos(2*Math.PI*harmonic*i/L));
 const S2=a.reduce((s,v)=>s+v*v,0);
 let wave=0, neutral=0;
 for(let i=0;i<L;i++){
  const v=a[i],nbr=[a[(i+1)%L],a[(i+L-1)%L],v,v],D=nbr.map(x=>x-v);
  wave+=16*Math.sin(t)**2*v*v-D.reduce((s,x)=>s+x*x,0);
  const f=6-4*Math.sin(t)**4,g=-2*Math.sin(2*t)*Math.sin(t)**2;
  const f2=16*Math.sin(t)**2*v*v-D.reduce((s,x)=>s+x*x,0);
  const g1=(-4*Math.cos(2*t)*Math.sin(t)**2+2*Math.sin(2*t)**2)*v+D.reduce((s,x)=>s+x,0);
  const g2=(8*Math.sin(2*t)*Math.sin(t)**2+4*Math.sin(2*t)*Math.cos(2*t))*v*v;
  const sigma=Math.hypot(f,g), sigma2=(f*f2+g1*g1+g*g2)/sigma-(g*g1)**2/(sigma**3);
  neutral+=sigma2;
  const sample=(s)=>{
   const U=I(t+s*v),V=J(t-s*v);
   const st=add([q(q(V,U),conj(V)),q(q(conj(V),U),V),...nbr.map(w=>I(t+s*w))]);
   const rotated=q(st,conj(U));
   const x=2-4*(Math.sin(t)**2-Math.sin(s*v)**2)**2+D.reduce((p,d)=>p+Math.cos(s*d),0);
   const y=-2*Math.sin(2*(t+s*v))*Math.sin(t-s*v)**2+D.reduce((p,d)=>p+Math.sin(s*d),0);
   ck(Math.abs(rotated[0]-x)<1e-13 && Math.abs(rotated[1]-y)<1e-13 && Math.abs(rotated[2])+Math.abs(rotated[3])<1e-13);
   const h=qp(U,V);
   ck(Math.abs(h-2*(Math.sin(t)**2-Math.sin(s*v)**2)**2)<1e-13);
   return Math.hypot(...st);
  };
  if(i%13===0){
   const h=.0001,fd=(sample(h)+sample(-h)-2*sample(0))/h**2;
   ck(Math.abs(fd-sigma2)<1e-6);
  }
 }
 ck(Math.abs(wave/S2-(16*Math.sin(t)**2-2*lam))<1e-12);
 if(lam<=t*t)ck(neutral>0);
}
console.log(count+" compact wave and neutral staple checks passed");
