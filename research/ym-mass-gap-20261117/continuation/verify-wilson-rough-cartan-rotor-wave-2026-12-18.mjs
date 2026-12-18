import assert from 'node:assert/strict';
let exact=0;
for(const [X,Y,L] of [[3,4,5],[5,7,11],[7,4,23],[4,5,31]]){
 const sizes=[X,Y,L], V=X*Y*L, at=(v,d)=>v.map((n,i)=>(n+(i===d)+sizes[i])%sizes[i]);
 const back=(v,d)=>v.map((n,i)=>(n-(i===d)+sizes[i])%sizes[i]);
 const P=(x,y)=>((13*x*y+11*y*y+19*x)%41)-20;
 const wrap=(n,d)=>(n+sizes[d])%sizes[d];
 const plane=(v,d)=>d===0?P(v[0],v[1])-P(v[0],wrap(v[1]-1,1)):
   d===1?P(wrap(v[0]-1,0),v[1])-P(v[0],v[1]):0;
 const u=(z)=>((5*z*z+z)%29)-14, p=z=>(7*z*z+3*z)%23-11;
 const phase=(v,d)=>plane(v,d)+(d===0?u(v[2]):0);
 const mom=(v,d)=>plane(v,d)+(d===0?p(v[2]):0);
 const plaquette=(F,v,d,e)=>F(v,d)+F(at(v,d),e)-F(at(v,e),d)-F(v,e);
 let ksum=0,kplane=0,kwave=0;
 for(let x=0;x<X;x++)for(let y=0;y<Y;y++)for(let z=0;z<L;z++){
  const v=[x,y,z];
  assert.equal(plaquette(phase,v,0,1),plaquette(plane,v,0,1));
  assert.equal(plaquette(phase,v,0,2),u(z)-u(wrap(z+1,2)));
  assert.equal(plaquette(phase,v,1,2),0);
  assert.equal([0,1,2].reduce((sum,d)=>sum+mom(v,d)-mom(back(v,d),d),0),0);
  for(let d=0;d<3;d++){
   const map=new Map(), put=(a,w)=>map.set(a,(map.get(a)||0)+w);
   for(let e=0;e<3;e++)if(e!==d){
    const w=plaquette(phase,v,d,e),z0=plaquette(phase,back(v,e),d,e);
    // Formal coefficients of sine at integer angles, with oddness only.
    if(w!==0)put(Math.abs(w),Math.sign(w));
    if(z0!==0)put(Math.abs(z0),-Math.sign(z0));
    if(d<2&&e<2){
     const A=plaquette(plane,v,d,e),B=plaquette(plane,back(v,e),d,e);
     if(A!==0)put(Math.abs(A),-Math.sign(A));
     if(B!==0)put(Math.abs(B),Math.sign(B));
    }
   }
   if(d===0){
    const A=u(z)-u(wrap(z+1,2)),B=u(wrap(z-1,2))-u(z);
    if(A!==0)put(Math.abs(A),-Math.sign(A));
    if(B!==0)put(Math.abs(B),Math.sign(B));
   }
   assert.ok([...map.values()].every(c=>c===0));exact++;
   ksum+=mom(v,d)**2;kplane+=plane(v,d)**2;kwave+=(d===0?p(z)**2:0);
  }
  exact+=4;
 }
 assert.equal(ksum,kplane+kwave);exact++;
}
const A=.1;
const numeric=[];
for(const L of [8,17,32,61,100,197]){
 const k=2*Math.PI/L,w=2*Math.sin(k/2), steps=200*L, dt=(Math.PI/2)/w/steps;
 const q=Array.from({length:L},(_,i)=>A*Math.cos(k*i)), p=Array(L).fill(0);
 const d=()=>q.map((x,i)=>q[(i+1)%L]-x);
 const force=()=>{const s=d().map(Math.sin);return s.map((x,i)=>x-s[(i+L-1)%L]);};
 const en=()=>[d().reduce((s,v)=>s+2*Math.sin(v/2)**2,0),p.reduce((s,v)=>s+v*v/2,0)];
 let f=force();const initial=en()[0];
 for(let j=0;j<steps;j++){for(let i=0;i<L;i++){p[i]+=dt*f[i]/2;q[i]+=dt*p[i];}
  f=force();for(let i=0;i<L;i++)p[i]+=dt*f[i]/2;
 }
 const [W,T]=en();assert.ok((W-T)/initial<-.999);assert.ok(Math.abs((W+T)/initial-1)<.00001);
 numeric.push({L,normalized_quarter_stress:(W-T)/initial});
}
console.log(JSON.stringify({exact,numeric}));
