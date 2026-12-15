// node verify-wilson-hot-moving-signed-window-2026-12-15.mjs
function ck(x,m){if(!x)throw Error(m)}
let geometry=0,multiplier=0,pressure=0,dimension=0,spectral=0;
for(const L of [8,12,16,32,64]){
 const edges=(i,j)=>["x:"+i+","+j,"y:"+((i+1)%L)+","+j,"x:"+i+","+((j+1)%L),"y:"+i+","+j];
 const used=[new Set(),new Set()];for(let i=0;i<L;i++)for(let j=0;j<L;j++){
  const s=used[(i+j)%2];for(const e of edges(i,j)){ck(!s.has(e),"same-color shared edge");s.add(e)}geometry++;
 }
}
const re=(p,k)=>Math.cos(p.reduce((s,x,i)=>s+x*k[i],0)), im=(p,k)=>Math.sin(p.reduce((s,x,i)=>s+x*k[i],0));
for(const L of [16,64,256,1024,4096])for(let ix=-Math.floor(L**.25);ix<=Math.floor(L**.25);ix++)for(const ax of [[0,1,2],[1,2,0],[2,0,1]]){
 const k=[ix,-ix/2,ix/3].map(x=>2*Math.PI*x/L),[i,j,l]=ax,d=[.5,.5,.5];d[l]=0;
 const corners=[[0,0,0],d.map(x=>2*x),d.map((x,h)=>h===i?2*x:0),d.map((x,h)=>h===j?2*x:0)];
 const c1=d.map((x,h)=>x+(h===l?.5:0)),c0=d.map((x,h)=>x-(h===l?.5:0));
 const dr=corners.reduce((s,p)=>s+re(p,k)/4,0)-(re(c1,k)+re(c0,k))/2;
 const di=corners.reduce((s,p)=>s+im(p,k)/4,0)-(im(c1,k)+im(c0,k))/2;
 const v=Math.cos(k[i]/2)*Math.cos(k[j]/2)-Math.cos(k[l]/2);
 ck(Math.abs(dr-v*re(d,k))+Math.abs(di-v*im(d,k))<2e-14,"native/cube Fourier multiplier");
 ck(Math.abs(v)<.376*Math.max(...k.map(x=>x*x))+1e-14,"second order");multiplier++;
}
for(const L of [8,64,512,4096,32768,2**20]){
 const K=Math.floor(L**.25);
 ck((2*K+1)**3-1>=L**.75,"mode count");
 ck((2*Math.PI*K/L)**2*Math.sqrt(L**3)<=4*Math.PI**2+1e-12,"volume debit");dimension++;
}
// Independent convex-pressure toy with an exactly known derivative; not a Wilson fit.
for(const a of [0,.01,.5,1,3,7,12])for(const z of [.0001,.002,.01,.05,.1,.2]){
 let v=0;const n=2000;for(let i=0;i<n;i++){
   const t=(i+.5)*z/n;v+=t*a*a/(Math.cosh(a*t)**2)*z/n
 }
 const exact=z*a*Math.tanh(a*z)-Math.log(Math.cosh(a*z));
 ck(Math.abs(v-exact)<1e-6,"pressure by parts");ck(v<=a*a*z*z+1e-14,"budget");pressure++;
}
for(let i=0;i<120;i++){
 const ell=.01+(i%7)/7, z=.005+(i%11)/8, f=[1,0,i%3,2,-3],w=[0,ell/2,2*ell,10*ell,20*ell];
 const ln=Math.hypot(...f.map((x,j)=>x*w[j])), hn=Math.hypot(...f.filter((x,j)=>w[j]>ell));
 ck(hn<=ln/ell+1e-13,"conserved current high-cut");
 // Generic counterexample: all order-one mass exactly on the plateau.
 const g=[2,0,0,0,z];ck(Math.hypot(...g.filter((x,j)=>w[j]<=ell))===2,"zero permitted");
 spectral++;
}
console.log(JSON.stringify({geometry,multiplier,pressure,dimension,spectral}));
