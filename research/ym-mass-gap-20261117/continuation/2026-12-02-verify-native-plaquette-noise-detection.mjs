import assert from 'node:assert/strict';
let checks=0;const ck=x=>{assert.ok(x);checks++;};
const q=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g+c*e+d*f-b*h,a*h+d*e+b*g-c*f];
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const z=[1,0,0,0], x=t=>[Math.cos(t),Math.sin(t),0,0], y=t=>[Math.cos(t),0,Math.sin(t),0];
for(let n=1;n<=256;n++){
 const C=[x(.13*n),y(.21*n),x(.6*n),y(1.2*n)],R=[y(n*.03),x(n*.023),x(n*.2),y(n*.25)];
 const a=C.map((c,i)=>q(R[i],c)).reduce(q,z);
 let Q=z,W=z;for(let i=0;i<4;i++){W=q(W,q(q(Q,R[i]),conj(Q)));Q=q(Q,C[i]);}
 const b=q(W,Q);
 ck(a.every((v,i)=>Math.abs(v-b[i])<1e-12));
}
for(const a of [1e-2,1e-3,1e-4,1e-5]){
 const l=Math.log(1/a),M=a**-4;
 ck(M*l*l*a**8<.01);ck(M*l*l*a**4>1);
}
console.log(checks+" loop-noise composition and threshold checks passed");
