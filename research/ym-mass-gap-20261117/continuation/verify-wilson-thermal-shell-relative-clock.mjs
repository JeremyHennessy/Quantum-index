import assert from 'node:assert/strict';
const ne=(a,b,t=2e-10)=>assert.ok(Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b)),a+" vs "+b);
const mm=(a,b)=>[
 a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],
 a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const m0=(a,b)=>a.map((v,i)=>v-b[i]), md=(a,b)=>[a,0,0,b];
const sym=([a,b,c,d])=>{const h=(a+d)/2;const r=Math.hypot((a-d)/2,(b+c)/2);return [h+r,h-r]};
const spec=(M,f)=>{const [u,v]=sym(M),x=f(u),y=f(v);if(u===v)return md(x,y);return M.map((t,i)=>(x-y)/(u-v)*(t-(i===0||i===3?v:0))+(i===0||i===3?y:0))};
const nrm=(m,p=Infinity)=>{const a=sym(m).map(Math.abs);return p===Infinity?Math.max(...a):(a[0]**p+a[1]**p)**(1/p)};
let heat=0, relative=0, rotated=0, hidden=0;
for(const a of [.125,.4,1,2])for(const e of [.013,.1,.5,1.1,2.1,3.5])for(const tilt of [.0002,.007,.07,.23,.8])for(const theta of [.11,.34,.61,1.08]){
 const u=Math.cos(theta),v=Math.sin(theta),W=[tilt*u,tilt*v,tilt*v,-tilt*u],A=md(1,Math.exp(-a*e));
 const hs=spec(A,Math.sqrt),Apr=mm(mm(hs,spec(W,Math.exp)),hs);
 const H=spec(A,x=>-Math.log(x)/a),Hp=spec(Apr,x=>-Math.log(x)/a);
 const w=nrm(m0(Hp,H));
 assert.ok(w<=tilt/a+2e-10);relative++;
 for(const B of [.5,1.8,4,8])for(const f of [.07,.125,.24]){
  const Z=h=>sym(h).reduce((s,x)=>s+Math.exp(-B*x),0);
  const za=Z(H),zb=Z(Hp);
  assert.ok(Math.abs(Math.log(zb/za))<=B*w+1e-10);
  const K=H.map((x,i)=>x+(i===0||i===3?Math.log(za)/B:0));
  const Kp=Hp.map((x,i)=>x+(i===0||i===3?Math.log(zb)/B:0));
  const t=B*f,h0=spec(K,x=>Math.exp(-t*x)),h1=spec(Kp,x=>Math.exp(-t*x));
  ne(nrm(h0,1/f),1);ne(nrm(h1,1/f),1);
  assert.ok(nrm(m0(h0,h1),1/f)<=2*t*w+2e-10);
  heat++;
 }
}
const B=8,L=2,R=1,c=1, q=1.3,E0=.7;
const packetW=(E,w,Z)=>Math.exp(-B*E-(2*R+c)*w)/Z;
for(const delta of [1e-1,1e-2,1e-4,1e-6])for(const s of [1/1000,1/18,1/5,1/2,1]){
 const inside=q+1.5*delta,outside=q+4*delta,t=Math.asin(s);
 const U=[Math.cos(t),-s,s,Math.cos(t)];
 const Hb=md(E0+inside,E0+outside);
 const Ha=mm(mm(U,Hb),[U[0],U[2],U[1],U[3]]);
 const W=nrm(m0(Ha,Hb));
 ne(W,(outside-inside)*s);
 const Z=1+Math.exp(-B*E0)+Math.exp(-B*(E0+inside))+Math.exp(-B*(E0+outside));
 const leaked=packetW(E0,inside,Z)*s*s;
 ne(leaked/packetW(E0,inside,Z),((W/delta)/2.5)**2,1e-7);
 rotated++;
}
for(const E of [2,6,12,36,65,80])for(const delta of [.01,.004,.00001]){
 // Avoid enumerating the exponentially many labels: M is the single exact
 // finite-space multiplicity in the proof, and rho is its thermal mass.
 const M=Math.floor(Math.exp(B*E)),rho=M*Math.exp(-B*E);
 const s=q+1.5*delta,t=q+4*delta;
 const Z0=1+rho*(1+Math.exp(-B*s)),Z1=1+rho*(1+Math.exp(-B*t));
 assert.ok(Z0>=1&&Z0<=3&&Z1>=1&&Z1<=3);
 const inside=rho*Math.exp(-(2*R+c)*s)/Z0;
 assert.ok(inside>.005);
 const aDiff=Math.exp(-(E+s))*(-Math.expm1(-(t-s)));
 assert.ok(aDiff<Math.exp(-E)*2.5*delta);
 assert.ok(2*rho*Math.exp(-B*s/2)/Z0<3); // normalized mark S_(B/c)^p
 hidden++;
}
console.log(JSON.stringify({relative,heat,rotated,hidden}));
