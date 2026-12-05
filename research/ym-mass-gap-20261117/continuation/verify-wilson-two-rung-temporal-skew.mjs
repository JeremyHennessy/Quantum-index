import assert from 'node:assert/strict';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
const conj=(a,b)=>mul(mul(a,b),inv(a)), path=(...xs)=>xs.reduce(mul);
const pair=(a,b,c)=>a.slice(1).reduce((s,x,i)=>s+x*conj(b,c)[i+1],0);
const imag=q=>[0,...q.slice(1)], pull=(a,v,b)=>path(a,v,inv(b));
const units=[];
for(let i=0;i<4;i++) for(const s of [-1,1]) units.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let m=0;m<16;m++) units.push(Array.from({length:4},(_,j)=>(m>>j)&1?.5:-.5));
let seed=320877,exact=0,changed=0,mixed=0;
const q=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return units[Math.floor(seed/2**32*24)];};
for(let i=0;i<8192;i++){
 const [tx,ty,tz,tw,te,tf,Ue,Uf,Ve,Vf,L,R,S,gx,gy,gz,gw,ge,gf,hx,hy,hz,hw,he,hf]=Array.from({length:25},q);
 const e=path(Ue,te,inv(Ve),inv(tx)),f=path(Uf,tf,inv(Vf),inv(ty));
 const ev=pull(tx,Ve,te),fv=pull(ty,Vf,tf),rv=pull(tz,R,tw);
 const x=mul(Ue,inv(ev)),y=mul(Uf,inv(fv)),a=path(L,rv,S);
 const literal=pair(imag(e),path(L,tz,R,inv(tw),S),imag(f));
 assert.equal(pair(imag(x),a,imag(y)),literal);exact++;
 const eh=path(pull(gx,Ue,ge),pull(ge,te,he),inv(pull(hx,Ve,he)),inv(pull(gx,tx,hx)));
 const fh=path(pull(gy,Uf,gf),pull(gf,tf,hf),inv(pull(hy,Vf,hf)),inv(pull(gy,ty,hy)));
 const ah=path(pull(gx,L,gz),pull(gz,tz,hz),pull(hz,R,hw),inv(pull(gw,tw,hw)),pull(gw,S,gy));
 assert.equal(pair(imag(eh),ah,imag(fh)),literal);exact++;
 if(pair(imag(x),path(L,R,S),imag(y))!==literal) changed++;
 if(i<1024){
  // Relative mixed finite difference of the kernel with coefficients frozen.
  const h=1e-4,beta=1.7, ax=i%3,ay=(i+1)%3;
  const shift=(s,j)=>[Math.cos(h),...[0,1,2].map(k=>j===k?s*Math.sin(h):0)];
  const k=(s,t)=>Math.exp(beta*(mul(shift(s,ax),x)[0]+mul(shift(t,ay),y)[0]-x[0]-y[0]));
  const rot=conj(a,[0,...[0,1,2].map(j=>j===ay?1:0)])[ax+1];
  const d=rot*(k(1,1)-k(1,-1)-k(-1,1)+k(-1,-1))/(4*h*h*beta);
  assert(Math.abs(d-rot*beta*x[ax+1]*y[ay+1])<2e-7);mixed++;
 }
}
assert(changed>1000);
let weights=0;
for (const beta of [1,2,3,5,16,64,250,1000]) for(let n=0;n<=200;n++) for(let d=-8;d<=8;d++) if(n+d>=0){
 // (1+W_{n+d}) <= (1+|d|)(1+W_n), checked by exact cross-products.
 const m=n+d, D=beta+n+1, E=beta+m+1;
 assert((E+m*(m+2))*D <= (1+Math.abs(d))*(D+n*(n+2))*E);
 assert((D+n*(n+2))*E <= (1+Math.abs(d))*(E+m*(m+2))*D);weights+=2;
}
console.log(JSON.stringify({exactGauge:exact,exactWeight:weights,numericalMixed:mixed,wrongUnpulledChanged:changed}));
