import assert from 'node:assert/strict';
let checks=0;
for(let n=2;n<=18;n++)for(let m=1;m<=9;m++){
  for(const p of [0,...Array.from({length:n-1},(_,i)=>i+1)]){
    const segments=p ? [[1,p-1],[p+1,n-1]] : [[1,n-1]];
    const intervals=[];
    for(const [l,u] of segments)if(l<=u)
      for(let s=l-m+1;s<=u;s++) intervals.push([Math.max(l,s),Math.min(u,s+m-1)]);
    for(let t=1;t<n;t++){
      assert.equal(intervals.filter(([l,u])=>l<=t&&t<=u).length,t===p?0:m);
      if(t!==p)assert.ok(intervals.filter(([l,u])=>l-1===t||u+1===t).length<=2);
      checks+=t===p?1:2;
    }
  }
}
// Symmetric positive transfer with a nonuniform invariant vector.
// Exact formulas in float arithmetic exercise the bridge/diagonal direction.
for(const p of [.1,.25,.5,.8])for(const q of [.14,.37,.68,.91])for(let r=1;r<=8;r++){
  const w=[p,1-p],v=w.map(Math.sqrt),Q=q**r;
  const Ar=(i,j)=>v[i]*v[j]+Q*((i===j?1:0)-v[i]*v[j]);
  let epsilon=0;
  for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++){
    const az=Ar(x,z)*Ar(z,y);
    const den=Ar(x,0)*Ar(0,y)+Ar(x,1)*Ar(1,y);
    epsilon=Math.max(epsilon,Math.abs(Math.log(az/(den*w[z]))));
  }
  assert.ok(1+Q*Q<=Math.exp(epsilon)*(1+1e-12));
  checks++;
}
console.log(checks+' interval/pinning and midpoint-to-trace checks passed');
