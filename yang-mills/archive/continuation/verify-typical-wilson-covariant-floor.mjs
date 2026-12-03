import assert from 'node:assert/strict';
const norm=x=>Math.hypot(...x),dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
let seed=60235,angles=0,geometry=0;
const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%413)-206;
for(let j=0;j<14000;j++){
 const v=[r(),r(),r()],w=[r(),r(),r()],x=[r(),r(),r()],n=norm(cross(v,w))**2;
 const v2=norm(v)**2,w2=norm(w)**2;
 if(!v2||!w2)continue;
 const gap=n/(v2+w2),bound=.5*Math.min(n/v2,n/w2);
 assert(gap>=bound-1e-9);
 assert(norm(cross(v,x))**2+norm(cross(w,x))**2>=gap*norm(x)**2-1e-4);angles++;
}
for(const L of [8,16,24,32])for(const N of [4,6,8]){
 const dims=[N,L,L,L],step=(v,i)=>v.map((x,j)=>j===i?(x+1)%dims[j]:x),key=(v,i)=>v.join(',')+':'+i;
 const pivots=new Set(),paths=new Set();
 for(let t=0;t<N;t+=2)for(let x=0;x<L;x+=8)for(let y=0;y<L;y+=8)for(let z=0;z<L;z+=8){
  pivots.add(key([t,x+1,y+1,z+1],2));
  pivots.add(key([t,x+5,y+1,z+1],2));
  for(let k=x+1;k<x+5;k++)paths.add(key([t,k,y+1,z+1],1));
 }
 for(const k of paths)assert(!pivots.has(k));
 for(const k of pivots){
  const [v,i]=k.split(':'),x=v.split(',').map(Number),j=Number(i);
  for(let p=0;p<4;p++)if(p!==j){
   const a=x.map((u,h)=>p===h?(u+dims[h]-1)%dims[h]:u);
   assert(!pivots.has(key(step(x,p),j))&&!pivots.has(key(a,j)));geometry+=2;
  }
 }
}
console.log({twoHolonomyBounds:angles,conflictFreePivotChecks:geometry});
