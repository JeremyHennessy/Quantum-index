import assert from "node:assert/strict";
const close=(x,y,eps=1e-10)=>assert.ok(Math.abs(x-y)<eps,[x,y].join(" != "));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mul=(a,b)=>[a[0]*b[0]-dot(a.slice(1),b.slice(1)),...cross(a.slice(1),b.slice(1)).map((x,i)=>x+a[0]*b[i+1]+b[0]*a[i+1])];
const inv=q=>[q[0],...q.slice(1).map(x=>-x)];
const unit=x=>x.map(t=>t/Math.hypot(...x));
const adv=(x,n,k,L)=>x.map((t,i)=>i===n?(t+k+L)%L:t);
const key=(x,i)=>x.join(",")+":"+i;
const square=(x,i,j,s,L)=>{
  const y=adv(x,i,1,L), z=adv(x,j,s,L);
  return {edges:[key(x,i),key(s>0?y:adv(y,j,-1,L),j),key(z,i),key(s>0?x:z,j)],
          opp:[z,adv(z,i,1,L)].map(v=>v.join(","))};
};
let geometry=0;
for(const L of [8,12])for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
  const k=3-i-j,x=[a,b,c],p=square(x,i,j,1,L),p1=square(x,i,k,1,L),p2=square(x,i,k,-1,L);
  for(const pair of [[p,p1],[p,p2],[p1,p2]]) assert.deepEqual(pair[0].edges.filter(e=>pair[1].edges.includes(e)),[key(x,i)]);
  assert.equal(new Set([...p1.opp,...p2.opp]).size,4);
  assert.ok(!p1.opp.includes(x.join(","))&&!p2.opp.includes(x.join(",")));
  geometry++;
}
let seed=32393205;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)*2-1;
const qrand=()=>unit(Array.from({length:4},rand));
const rot=(q,v)=>mul(mul(q,[0,...v]),inv(q)).slice(1);
let gauss=0,transverse=0;
for(let s=0;s<250;s++){
  const [e,...qs]=Array.from({length:7},qrand);
  const cycle=other=>{
    const all=[e,...other], hol=all.reduce(mul);
    const n=unit(hol.slice(1));let vec=n;const out=[];
    for(const u of all){out.push(vec.map(x=>x/2));vec=rot(inv(u),vec);}
    vec.forEach((x,j)=>close(x,n[j]));
    out.forEach(v=>close(Math.hypot(...v),.5));
    gauss++;
    return out;
  };
  const v1=cycle(qs.slice(0,3)),v2=cycle(qs.slice(3)),d=dot(v1[0],v2[0]);
  const jacSq=dot(cross(v1[0],v2[0]),cross(v1[0],v2[0]))/(1-d*d);
  close(jacSq,(1-16*d*d)/(16*(1-d*d)));
  assert.ok(jacSq>= (1-16*d*d)/16-1e-12);
  transverse++;
}
const sets=new Set(Array.from({length:16},(_,m)=>[1,3,9,27].reduce((a,v,i)=>a+((m>>i)&1?v:-v),0)));
assert.equal(sets.size,16);
assert.ok(!sets.has(0));
let harmonics=0;
for(let test=0;test<12;test++){
  const U=Array.from({length:4},qrand), axes=Array.from({length:4},()=>unit(Array.from({length:3},rand)));
  const Y=Array.from({length:97},(_,j)=>{
    const t=j*2*Math.PI/97, all=U.map((u,i)=>{
      const a=[1,3,9,27][i]*t,q=[Math.cos(a),...axes[i].map(x=>x*Math.sin(a))];
      const v=mul(q,u);
      return ((test>>i)&1)?inv(v):v;
    });
    return all.reduce(mul)[0];
  });
  for(let k=-48;k<=48;k++)if(!sets.has(k)){
    let a=0,b=0;Y.forEach((y,j)=>{const t=j*k*2*Math.PI/97;a+=y*Math.cos(t);b+=y*Math.sin(t);});
    close(Math.hypot(a,b)/97,0);harmonics++;
  }
}
let annuli=0;
for(const a of [0,.01,.5,1,5])for(const c of [0,.01,.5,1,10])for(const d of [.0001,.01,.1,1]){
  const area=Math.PI*(Math.max(0,(c+d)**2-a*a)-Math.max(0,Math.max(0,c-d)**2-a*a));
  assert.ok(area>=-1e-12&&area<=4*Math.PI*d*(c+d)+1e-12);
  annuli++;
}
let balance=0;
for(let a=0;a<15;a++)for(let b=0;b<15;b++){
  const z=2**-a,l=2**-b,T=Math.min(z**(-.4),l**(-2/3));
  assert.ok(T>=1&&z*T*T<=z**.2+1e-12&&l*T<=l**(1/3)+1e-12);
  close(T**(-.5),Math.max(z**.2,l**(1/3)));
  balance++;
}
console.log({geometry,gauss,transverse,harmonics,annuli,balance});
