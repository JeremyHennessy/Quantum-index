/* Verification fixtures: finite positive Z_6 rings, exact likelihood
   algebra; compact SU(2) one-link Haar quadrature and Gaussian controls.
   They are not simulations of the four-dimensional physical theory. */
const N=6, sq=x=>x*x, mod=x=>(x+N)%N;
const near=(a,b)=>Math.abs(a-b)<3e-10*Math.max(1,Math.abs(a),Math.abs(b));
const demand=(ok,msg)=>{if(!ok)throw Error(msg)};
let rings=0, likelihoods=0, fibre=0, paid=0, compact=0, gaussian=0;
for(const beta of [.025,.05,.15,.4,.8,1.3])for(const sign of [-1,1])for(const power of [1,2,3]){
 const d=[];
 const weight=(b,y,z,o)=>Math.exp(beta*([b-y,y-z,z-o,o-b].reduce((a,k)=>a+Math.cos(2*Math.PI*k/N),0)));
 const wmap=new Map(),fmap=new Map();
 const F=z=>sign*(Math.cos(2*Math.PI*z/N)+.48*Math.sin(4*Math.PI*z/N))**power;
 const G=o=>Math.sin(2*Math.PI*o/N)+.21;
 let Z=0;
 for(let b=0;b<N;b++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)for(let o=0;o<N;o++){
   const w=weight(b,y,z,o),a=b+N*o,c=b+N*(y+N*o);Z+=w;d.push({b,y,z,o,w,a,c});
   for(const [m,k] of [[wmap,a],[fmap,c]]){const [q,s]=m.get(k)??[0,0];m.set(k,[q+w,s+w*F(z)])}
 }
 const E=fn=>d.reduce((s,x)=>s+x.w*fn(x)/Z,0);
 const h=a=>wmap.get(a)[1]/wmap.get(a)[0], high=c=>fmap.get(c)[1]/fmap.get(c)[0];
 const D=E(x=>sq(high(x.c)-h(x.a)));
 demand(near(D,E(x=>sq(high(x.c)))-E(x=>sq(h(x.a)))),"telescoping");
 for(const t of [1,2])for(const mix of [false,true]){
   const bump=o=>o%2?1:-1; // adaptive orientation on the fixed exterior
   const rho=(x,s)=>weight(mod(x.b+s*bump(x.o)),x.y,x.z,x.o)/x.w;
   const r=x=>mix?(rho(x,t)+rho(x,-t))/2:rho(x,t);
   const hm=(x,k)=>h(mod(x.b+k*bump(x.o))+N*x.o);
   const mass=(x,k)=>wmap.get(mod(x.b+k*bump(x.o))+N*x.o)[0]/wmap.get(x.a)[0];
   const R=4*beta*sq(2*Math.PI*t/N); // safe Hessian constant (twice needed here)
   demand(near(E(r),1),"normalization");
   if(!mix)demand(E(x=>sq(r(x)-1))<=Math.expm1(R)+1e-10,"chi squared");
   for(let o=0;o<N;o++){
     const e=fn=>E(x=>x.o===o?fn(x):0)/E(x=>+(x.o===o));
     demand(near(e(r),1),"conditional mass");
     if(!mix)demand(e(x=>sq(r(x)-1))<=Math.expm1(R)+1e-10,"conditional chi squared");
     likelihoods++;
   }
   const drift=x=>mix?(mass(x,t)*(hm(x,t)-h(x.a))+mass(x,-t)*(hm(x,-t)-h(x.a)))/2:mass(x,t)*(hm(x,t)-h(x.a));
   for(const a of wmap.keys()){
     const e=fn=>E(x=>x.a===a?fn(x):0)/E(x=>+(x.a===a));
     demand(near(e(drift),e(x=>(high(x.c)-h(x.a))*(r(x)-1))),"stopped increment");
     fibre++;
   }
   const inner=E(x=>G(x.o)*drift(x)), chi=E(x=>sq(G(x.o)*(r(x)-1)));
   demand(sq(inner)<=D*chi+1e-13,"actual paid probe");paid++;
 }
 rings++;
}
const logz=x=>{
 let s=0,M=16000;
 for(let k=0;k<=M;k++){
 const r=Math.PI*k/M;s+=(k===0||k===M?1:k%2?4:2)*sq(Math.sin(r))*Math.exp(x*(Math.cos(r)-1));
 }
 return x+Math.log(s*2/(3*M));
};
for(const b of [.1,.5,2,10,40,100,400])for(const u of [.003,.011,.05,.18,.7,1.2]){
 const Q=b*u*u, a=logz(b);
 const v=logz(b*Math.sqrt(5-4*Math.cos(u)))-a;
 const w=logz(b*Math.abs(2*Math.cos(u)-1))-a;
 demand(v<=Q+1e-10,"actual compact chi squared bound");
 const s=(Math.expm1(v)+Math.expm1(w))/2;
 demand(s>=-1e-10 && s<=16*Q*Q*Math.exp(8*Q)+1e-10,"actual compact even bound");
 if(b===400&&u===.003)demand(v/Q>.99,"sharp compact cost");
 compact++;
}
for(const q of [0,1e-5,.013,.27,.77,1,5,19]){
 const delta=(Math.expm1(q)+Math.expm1(-q))/2;
 demand(near(delta,2*sq(Math.sinh(q/2))),"Gaussian even susceptibility");
 if(q>0&&q<.02)demand(Math.abs(delta/(q*q)-.5)<1e-5,"Gaussian quartic leading cost");
 gaussian++;
}
console.log({rings,likelihoods,fibre,paid,compact,gaussian});
