import assert from "node:assert/strict";
const add=(u,v)=>[u[0]+v[0],u[1]+v[1]],neg=u=>[-u[0],-u[1]],mul=(u,v)=>[u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0]],prod=(u,v,s)=>Array.from({length:4},(_,i)=>{
 const table=[[[0,0,1],[1,1,-1],[2,2,-1],[3,3,-1]],[[0,1,1],[1,0,1],[2,3,1],[3,2,-1]],[[0,2,1],[2,0,1],[3,1,1],[1,3,-1]],[[0,3,1],[3,0,1],[1,2,1],[2,1,-1]]];
 return table[i].reduce((z,[j,k,d])=>add(z,d===1?mul(u[j],v[k]):neg(mul(u[j],v[k]))),[0,0]);
});
const conj=q=>q.map((u,i)=>i===0?u:neg(u));
const id=[[1,0],[0,0],[0,0],[0,0]];
let seed=72821;function R(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function nv(d){const x=Array.from({length:d},()=>2*R()-1);const z=Math.hypot(...x);return x.map(v=>v/z);}
let checks=0;
for(let m=0;m<160;m++){
 const hs=Array.from({length:4},()=>nv(4).map(x=>[x,0]));
 const as=Array.from({length:4},()=>({u:nv(3),v:R()*2}));
 const dirs=Array.from({length:4},()=>R()<.5);
 const lift=(s,e)=>{const q=prod([[Math.cosh(s*as[e].v),0],...as[e].u.map(x=>[0,x*Math.sinh(s*as[e].v)])],hs[e]);return dirs[e]?q:conj(q);};
 const trace=s=>[0,1,2,3].map(e=>lift(s,e)).reduce((x,y)=>prod(x,y),id)[0][0];
 const v=as.reduce((h,a)=>h+a.v*a.v,0),k=Math.max(...as.map(a=>a.v));
 for(const s of [.002,.05,.2,.8]){
  assert.ok(Math.abs(trace(s)-trace(0))<=2*s*s*v*Math.exp(4*s*k)+1e-13);
  assert.ok(Math.abs(trace(s)-trace(-s))<1e-12);checks+=2;
 }
}

const sq=x=>x*x;
const dot=(u,v)=>u.reduce((z,w,k)=>z+w*v[k],0);
const qa=x=>x.map(y=>[y,0]);
const scale=(a,s)=>a.map(v=>v*s);
const aexp=(s,a,imag=false)=>{
 const b=Math.hypot(...a);if(b===0)return id;
 return imag?[[Math.cosh(s*b),0],...scale(a,Math.sinh(s*b)/b).map(x=>[0,x])]:[[Math.cos(s*b),0],...scale(a,Math.sin(s*b)/b).map(x=>[x,0])];
};
const rot=(U,A)=>prod(prod(conj(U),[[0,0],...qa(A)]),U).slice(1).map(t=>t[0]);
const vsize=(a,b)=>a.reduce((z,x,i)=>z+sq(x-b[i]),0);
for(let k=0;k<300;k++){
 const v0=qa(nv(4)), eps=k%2===0?.0002*(1+k%11):.22;
 const v1=prod(aexp(eps,nv(3)),v0);
 const s0=prod(aexp(eps*(1+R()),nv(3)),v0),s1=prod(aexp(eps*(1+R()),nv(3)),v1);
 const A=scale(nv(3),.01+.98*R()),ap=R(),am=k%4===0?ap:Math.min(1,ap+eps*R());
 const bp=rot(s1,A),bm=rot(s0,A),dh=(1-prod(v1,conj(v0))[0][0])+(1-prod(v0,conj(s0))[0][0])+(1-prod(v1,conj(s1))[0][0]);
 const normal=prod(v1,conj(v0))[0][0];
 for(const t of [.003,.03,.2,.8]){
  const W=(U,B,f)=>prod(prod(aexp(t*f,A,true),U),aexp(-t*f,B,true));
  const w1=W(v1,bp,ap),w0=W(v0,bm,am);
  const got=prod(w1,conj(w0))[0][0];
  assert.ok(Math.abs(got-normal)<=25*t*t*dot(A,A)*(sq(ap-am)+dh)+2e-14);
  const only=prod(W(v1,bp,ap),conj(v0))[0][0];
  assert.ok(Math.abs(only-normal)<=20*t*t*dot(A,A)*dh+2e-14);checks++;
  for(const [Wv,S,V] of [[w1,s1,v1],[w0,s0,v0]]){
   const p=prod(Wv,conj(S))[0],p0=prod(V,conj(S))[0];
   assert.ok(Math.abs(p[0]-p0[0])<2e-13&&Math.abs(p[1])<2e-13);
  }
  checks+=3;
 }
}
console.log(checks+" complex quaternion staple symmetries and temporal mismatch checks");
