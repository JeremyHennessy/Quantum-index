// Spherical fourth moments and actual periodic plaquette incidence.
const ok=(x,s)=>{if(!x)throw Error(s)}, near=(a,b)=>Math.abs(a-b)<1e-12*(1+Math.abs(a)+Math.abs(b));
const V=[];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(const a of [-1,1])for(const b of [-1,1]){
 const v=[0,0,0,0];v[i]=a/Math.sqrt(2);v[j]=b/Math.sqrt(2);V.push(v);
}
const Q=t=>(4*t*t-1)/3, chi=x=>4*x*x-1;
let fourth=0,spin=0,incidence=0,grid=0,smooth=0,maxGrid=0;
const knots=[-1,-.95,-.75,-.5,-.25,-.05,0,.05,.15,.33,.5,.70,.75,.95,1];
for(const t of knots)for(const c of knots)for(const phi of [0,.3,1.4,2.2]){
 const v=[t,Math.sqrt(1-t*t)*Math.cos(phi),Math.sqrt(1-t*t)*Math.sin(phi),0];
 let m=0,c2=0,e=0;
 for(const a of V){
  const x=a[0],y=v.reduce((s,z,i)=>s+z*a[i],0),zb=c*c*y*y+(1-c*c)*(1-y*y)/3;
  m+=x*x*y*y/24;c2+=chi(x)*chi(y)/24;e+=chi(x)*(4*zb-1)/24;
 }
 ok(near(m,(1+2*t*t)/24)&&near(c2,Q(t)),"Haar fourth moment");fourth++;
 ok(near(e,Q(t)*Q(c)), "conditional relative reference exact polynomial");spin++;
}
for(const n of [4,6,8,10,16,20,32,48,64]){
 const shift=(p,i)=>p.map((x,k)=>k===i?(x+1)%n:x);
 const active=(p,dir)=>dir===3&&p[3]===0;
 let faces=0, vertices=0;
 for(let t=0;t<n;t++)for(const x of [0,1,n-1])for(const y of [0,1,n-1])for(const z of [0,1,n-1]){
  const p=[x,y,z,t]; if(active(p,3))vertices++;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   const k=[active(p,i),active(shift(p,i),j),active(shift(p,j),i),active(p,j)].filter(Boolean).length;
   ok(k===0||(k===2&&j===3&&t===0),"one-layer compact plaquette incidence");faces+=k===2;
  }
 }
 ok(vertices===27&&faces===81,"weighted graph exact slice, translation and seam representatives");incidence++;
 const sin=Array.from({length:n},(_,x)=>Math.sin(Math.PI*x/n)**2);
 let sum=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
  if(!(i||j||k))continue;
  sum+=1/(4*(sin[i]+sin[j]+sin[k])*n**3);
 }
 ok(sum>0&&sum<13/16,"uniform finite inverse-Laplacian grid bound");maxGrid=Math.max(maxGrid,sum);grid++;
 for(const alpha of [0,Math.PI/3,Math.PI/2]){
  const th=x=>alpha*(1-Math.cos(2*Math.PI*x/n))/(2*(n-1));
  const total=x=>-(n-1)*th(x);
  ok(near(Math.cos(total(n/2)),Math.cos(alpha)),"exact closing reference");
  for(let x=0;x<n;x++){
   const delta=th(x)-th((x+1)%n),price=2*Math.sin(delta/2)**2;
   ok(price<=4*Math.PI**4/n**4,"smooth gauge exterior price");
   smooth++;
  }
 }
}
console.log(JSON.stringify({fourth,spin,incidence,grid,smooth,maxGrid}));
