/* Finite quaternion check of the signed common-offset comparison. Not a gauge-field sampler. */
const assert=(v,m)=>{if(!v)throw Error(m);};
const A=(x,y)=>x.map((u,i)=>u+y[i]), S=(x,y)=>x.map((u,i)=>u-y[i]), sc=(x,a)=>x.map(y=>y*a);
const norm=q=>Math.hypot(...q), Id=[1,0,0,0], zero=[0,0,0,0];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const prod=qs=>qs.reduce(mul,Id);
let seed=0xb77832f0;
const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32);
for(let test=0;test<512;test++){
  const n=4+test%8,k=3+test%5;
  let w=Array.from({length:k},()=>rnd()+1e-5);const tot=w.reduce((a,b)=>a+b);w=w.map(x=>x/tot);
  const mean=f=>w.reduce((a,b,x)=>A(a,sc(f(x),b)),zero);
  const X=Array.from({length:n},()=>Array.from({length:k},()=>{const q=Id.map(()=>2*rnd()-1);return sc(q,1/norm(q));}));
  const mu=X.map(q=>mean(x=>q[x])), v=mu.map(q=>Math.max(0,1-norm(q)**2));
  const useBest=mu.map(q=>1-norm(q)<.25);
  const m=mu.map((q,j)=>useBest[j]?sc(q,1/norm(q)):q);
  const contrast=S(mean(x=>prod(X.map(q=>q[x]))),prod(mu));
  const telescope=mu.reduce((a,_,i)=>A(a,mean(x=>mul(mul(prod(mu.slice(0,i)),S(X[i][x],mu[i])),S(prod(X.slice(i+1).map(q=>q[x])),prod(mu.slice(i+1)))))),zero);
  assert(norm(S(contrast,telescope))<1e-12,"exact signed telescoping");
  let pair=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pair+=Math.sqrt(v[i]*v[j]);
  assert(norm(contrast)<=pair+1e-12,"pair dispersion bound");
  const price=mu.reduce((a,q,i)=>a+(useBest[i]?1-norm(q):0),0);
  assert(Math.abs(prod(m)[0]-mean(x=>prod(X.map(q=>q[x])))[0])<=pair+price+1e-12,"native best/fallback bound");
}
for(let test=1;test<=128;test++){
  const t=test/10000, q=[Math.cos(t),Math.sin(t),0,0], qis=[Math.cos(t),-Math.sin(t),0,0];
  const v=Math.sin(t)**2;
  for(const sign of [-1,1]){
    const g=sc(Id,sign), actual=prod([Id,Id,g,Id])[0];
    const coherent=(prod([q,q,g,Id])[0]+prod([qis,qis,g,Id])[0])/2;
    const cancel=(prod([q,qis,g,Id])[0]+prod([qis,q,g,Id])[0])/2;
    assert(Math.abs(actual-coherent-2*sign*v)<1e-12&&Math.abs(actual-cancel)<1e-12,"coherence and both signs");
  }
}
console.log("640 signed connector cases passed");
