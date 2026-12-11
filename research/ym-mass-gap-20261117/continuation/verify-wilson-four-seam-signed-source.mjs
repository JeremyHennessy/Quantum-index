import assert from 'node:assert/strict';
const tr=(a,n)=>Array.from({length:n},(_,i)=>a[n*i+i]).reduce((x,y)=>x+y,0);
const transpose=(a,n)=>a.map((_,i)=>a[(i%n)*n+Math.floor(i/n)]);
const prod=(a,b,n)=>a.map((_,i)=>{let t=0;for(let k=0;k<n;k++)t+=a[Math.floor(i/n)*n+k]*b[k*n+i%n];return t});
const sub=(a,b)=>a.map((v,i)=>v-b[i]), diag=(a)=>Array.from({length:a.length**2},(_,i)=>i%(a.length+1)?0:a[Math.floor(i/a.length)]);
const scalar=(a,x)=>a.map(v=>v*x);
const p4=(a,n)=>{const b=prod(a,a,n);return prod(b,b,n);};
const s4=(a,n)=>{const b=prod(transpose(a,n),a,n);return tr(prod(b,b,n),n)**.25};
const s8=(a,n)=>tr(p4(prod(transpose(a,n),a,n),n),n)**.125;
const demand=(a,b,rel=2e-11)=>assert.ok(Math.abs(a-b)<=rel*Math.max(1,Math.abs(a),Math.abs(b)),a+' vs '+b);
let calendars=0,caps=0,cancel=0,dense=0;
for(const b of [.05,.16,.38,.51])for(const v of [.0001,.003,.02,.18,.7])for(const eta of [0,.17,.9,7]){
 const C=[.94,b,b,.73],D=C.map((a,i)=>a*[.29,-1.31,eta,1.15][i]),M=diag([Math.exp(v),Math.exp(-v)]);
 const A=prod(C,C,2),Ap=prod(prod(C,M,2),C,2);
 const H=prod(C,D,2),Hp=prod(prod(C,M,2),D,2);
 let z=0,zm=0,trace=0;
 for(let l=0;l<256;l++){
  const x=Array.from({length:8},(_,k)=>(l>>k)&1);
  let pr=1, tilt=1;
  for(let k=0;k<8;k++){pr*=C[2*x[k]+x[(k+1)%8]];if(k%2)tilt*=M[3*x[k]];}
  z+=pr; zm+=pr*tilt;
  const f=[.29,-1.31,eta,1.15];
  trace+=pr*tilt*f[2*x[1]+x[2]]*f[2*x[5]+x[4]];
 }
 demand(z,tr(p4(A,2),2)); demand(zm,tr(p4(Ap,2),2));
 demand(trace,tr(prod(prod(prod(Hp,Ap,2),transpose(Hp,2),2),Ap,2),2));
 calendars++;
 const sd=s8(D,2)/z**.125;
 const a=scalar(H,z**(-.25)),ap=scalar(Hp,zm**(-.25)),e=s4(sub(ap,a),2);
 assert.ok(e<=Math.expm1(2*v)*sd+2e-11);
 assert.ok(s4(ap,2)<=Math.exp(2*v)*sd+2e-11);
 caps++;
}
const a1=[.5,.5,1/Math.sqrt(2)],a2=[.5,.5,-1/Math.sqrt(2)],b3=[1/Math.sqrt(2),-1/Math.sqrt(2),0];
const U=Array.from({length:9},(_,i)=>[a1,a2,b3][i%3][Math.floor(i/3)]);
const Ut=transpose(U,3),l=.6;
for(const e of [.011,.003,.00023,.000009,.000001])for(const factor of [.005,.06,.23,.95]){
 const v=factor*Math.sqrt(e), A=prod(prod(U,diag([1,l,e]),3),Ut,3);
 const F=diag([1/e,-1/e,0]),M=diag([Math.exp(v),Math.exp(-v),1]);
 const D=prod(prod(A,F,3),A,3),Dp=prod(prod(prod(A,M,3),F,3),A,3);
 const old=prod(prod(Ut,D,3),U,3),form=prod(prod(Ut,Dp,3),U,3);
 demand(old[1],0,4e-10);demand(form[1],l*Math.sinh(v)/(2*e),2e-9);
 assert.ok(s4(D,3)<3);
 assert.ok(s4(sub(Dp,D),3)>=Math.abs(form[1])-1e-8);cancel++;
}
for(const N of [2,4,6,8,10])for(const i of [0,1,2])for(const j of [0,1,2])if(i!==j){
 const get=(x,b)=>b===i&&x[j]%2?-1:1, bump=(x,b)=>x.map((t,k)=>b===k?(t+1)%N:t);
 let negative=0;
 for(let ix=0;ix<N;ix++)for(let iy=0;iy<N;iy++)for(let iz=0;iz<N;iz++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
  const x=[ix,iy,iz],p=get(x,a)*get(bump(x,a),b)*get(bump(x,b),a)*get(x,b);
  assert.equal(p,(a===i&&b===j)||(a===j&&b===i)?-1:1);
  if(p===-1)negative++;
 }
 assert.equal(negative,N**3);dense++;
}
console.log(JSON.stringify({calendars,caps,cancel,dense}));
