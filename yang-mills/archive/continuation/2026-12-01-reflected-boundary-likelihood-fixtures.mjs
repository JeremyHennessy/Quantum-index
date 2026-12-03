// Exact identities evaluated on a synthetic conditional-independence fixture.
// It tests the formulas, not a Wilson regulator or its spectrum.
import assert from 'node:assert/strict';
const p=[.2,.3,.5], values=[[-1,1],[-2,0,2],[-1,3,4]], probs=[[.4,.6],[.4,.2,.4],[.2,.3,.5]];
const sum=(xs,w)=>xs.reduce((r,v,k)=>r+v*w[k],0);
const jet=t=>{
 const m=values.map((xs,b)=>sum(xs.map(x=>Math.exp(t*x)),probs[b]));
 const Z=sum(m,p), A=m.map(x=>x/Z), P=A.map((x,b)=>x*p[b]);
 const mean=values.map((xs,b)=>sum(xs.map(x=>x*Math.exp(t*x)),probs[b])/m[b]);
 const variance=values.map((xs,b)=>sum(xs.map(x=>(x-mean[b])**2*Math.exp(t*x)),probs[b])/m[b]);
 const S=mean.map(x=>x-sum(mean,P)),I=sum(S.map(x=>x*x),P),v=sum(variance,P);
 return {A,S,I,second:A.map((x,b)=>x*(S[b]**2-I+variance[b]-v))};
};
const norm=x=>Math.sqrt(sum(x.map(v=>v*v),p));
let observations=0;
for(const t of [-.5,-.1,0,.1,.5]){
 const y=jet(t),l=jet(t-1e-4),r=jet(t+1e-4);
 const second=y.A.map((v,b)=>(l.A[b]+r.A[b]-2*v)/1e-8);
 assert.ok(norm(second.map((v,b)=>v-y.second[b]))<1e-6);
 const velocity=y.A.map((v,b)=>(Math.sqrt(r.A[b])-Math.sqrt(l.A[b]))/2e-4);
 assert.ok(Math.abs(norm(velocity)**2-y.I/4)<1e-7);
 observations+=2;
}
const anch=Math.sqrt(jet(0).I);
assert.ok(Math.abs(norm(jet(1e-6).A.map(v=>(v-1)/1e-6))-anch)<1e-5);
console.log(JSON.stringify({observations,anch}));
