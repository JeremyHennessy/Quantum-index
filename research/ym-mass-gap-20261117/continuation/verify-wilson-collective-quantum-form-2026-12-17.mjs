import assert from 'node:assert/strict';
let count=0, seed=0xa33c0497;
const check=(ok,...x)=>{assert.ok(ok,JSON.stringify(x)); count++;};
const close=(x,y,t=2e-12)=>check(Math.abs(x-y)<=t,x,y);
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
const I=[1,0,0,0],basis=[I,[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const norm=q=>Math.hypot(...q);
const unit=q=>q.map(x=>x/norm(q));
const exp=(v,t)=>{const r=norm(v);return [Math.cos(t*r),...v.map(x=>x*(r?Math.sin(t*r)/r:t))];};
const prod=(...q)=>q.reduce(mul,I);
const conj=(q,r)=>prod(q,r,inv(q));
const tr=(U,S)=>prod(S[0],U[0],S[1],U[1],inv(U[2]),inv(S[2]),inv(U[3]),inv(S[3]))[0];
const mean=(U,S)=>{let sum=0;for(const a of basis)for(const b of basis)for(const c of basis)sum+=tr(U,[conj(a,S[0]),conj(b,S[1]),conj(c,S[2]),conj(a,S[3])]);return sum/64;};
const v=()=>[rand()-.5,rand()-.5,rand()-.5];
for(let k=0;k<512;k++){
 const U=Array.from({length:4},()=>unit([rand()-.5,...v()]));
 const V=Array.from({length:4},v),t=rand()-.5;
 const P=tr(U,[I,I,I,I]);
 for(const sign of [-1,1]){
  const S=V.map(x=>exp(x,t*sign));
  close(mean(U,S),P*S[1][0]*S[2][0]*prod(inv(S[3]),S[0])[0]);
 }
 // For the symmetric decrement the arbitrary-link first derivative is O(t^2).
 const l=k%4,h=.0001, vv=unit(v()), Vhat=U.slice();
 const d=(u,t)=>.5*(tr(u,V.map(x=>exp(x,t)))+tr(u,V.map(x=>exp(x,-t))))-P;
 Vhat[l]=mul(exp(vv,h),U[l]);const dp=d(Vhat,t)-d(Vhat,0);
 Vhat[l]=mul(exp(vv,-h),U[l]);const dm=d(Vhat,t)-d(Vhat,0);
 check(Math.abs((dp-dm)/(2*h))<=8*t*t+2e-9);
}
for(let n=8;n<=52;n++){
 const phi=1/(n*n), t=.125*Math.sqrt(phi), C=Math.cos(phi);
 const ax=t=>[Math.cos(t),0,0,Math.sin(t)];
 const f=y=>Math.max(1-phi*(y+.5)**2,0);
 const xy=(r,x)=>[r*Math.cos(x),r*Math.sin(x),0];
 let aligned=0, averaged=0;
 for(let y=-n-1;y<=n+1;y++){
  const g=y===-1?1:(f(y)-f(y+1))/(2*Math.sin(phi*(y+1)));
  const V=[xy(f(y),-2*phi*y),xy(g,-Math.PI/2-phi*(y+1)),xy(f(y+1),-2*phi*(y+1)),xy(g,-Math.PI/2-phi*(y+1))];
  const U=[ax(-phi*y),I,ax(-phi*(y+1)),I],S=V.map(x=>exp(x,t)),Sm=V.map(x=>exp(x,-t));
  close(tr(U,[I,I,I,I]),C);
  const A=.5*(tr(U,S)+tr(U,Sm))-C,B=mean(U,S)-C;
  close(B,C*(S[1][0]*S[2][0]*prod(inv(S[3]),S[0])[0]-1));
  check(B<=2e-13);aligned+=A;averaged+=B;
 }
 check(aligned>.001*phi*phi*n, n,aligned);
 check(averaged<-.001*phi*n,n,averaged);
}
console.log(count+' quaternion gauge-average, derivative and weak-flux sign checks');
