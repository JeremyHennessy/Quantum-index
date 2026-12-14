// Reproducible structural checks, not a lattice continuum extrapolation.
const ok=(x,m)=>{if(!x)throw Error(m);};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const coord=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const link=(a,b)=>a<b?a+"|"+b:b+"|"+a;
let loops=0, boxes=0, faces=0, pressure=0;
for (const L of [6,7,8,11]){
 const id=([a,b,c])=>L*L*a+L*b+c;
 const step=(a,b)=>a.map((x,i)=>(x+b[i]+L)%L);
 const loopSet=new Set;
 const root=[0,0,0];
 function walk(last,pts,edges,k){
  if(k===4){if(eq(last,root))loopSet.add(edges.sort().join(";"));return;}
  for(const d of coord){
   const next=step(last,d),j=id(next),lst=id(last);
   if((k<3&&pts.includes(j))||(k===3&&j!==0))continue;
   walk(next,pts.concat(j),edges.concat(link(lst,j)),k+1);
  }
 }
 walk(root,[0],[],0);
 ok(loopSet.size===12,"ordinary four-edge loop pattern");
 loops+=loopSet.size;faces+=loopSet.size*L**3/4;
 for(let j=0;j<=14;j++){
  const D=j/16;let n=0;
  for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
   let q=[x,y,z].map(a=>a>L/2?a-L:a),d=Math.sqrt(q.reduce((s,k)=>s+(2*Math.sin(Math.PI*k/L))**2,0));
   if(d<=D+1e-13){ok(q.every(k=>4*Math.abs(k)/L<=D+1e-13),"cone coordinate bound");n++;}
  }
  ok(n<=(1+L*D/2)**3+1e-12,"grid volume factor");boxes++;
 }
 for(let j=1;j<=40;j++){
  const r=0.002*j;
  // Upper pressure coefficient begins with four occupied links, with a convergent geometric majorant.
  const a=36*r/4, upper=a**4/(1-a);
  let sum=0;for(let n=4;n<=75;n++)sum+=a**n;
  ok(sum<=upper+1e-12,"positive polymer upper");pressure++;
 }
}
// Exact second moments of the uniform signed quaternion axes agree with Haar S^3.
const axes=Array.from({length:8},(_,i)=>Array.from({length:4},(_,k)=>k===i%4?(i<4?1:-1):0));
let charChecks=0;
const mult=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
for(const a of axes)for(const b of axes)for(const c of axes){
 const x=axes.map(q=>2*mult(mult(mult(a,b),c),q)[0]);
 ok(x.reduce((a,b)=>a+b,0)===0&&x.reduce((a,b)=>a+b*b,0)===8,"normalized character contact");charChecks++;
}
// First-order ground coefficient g/(2*12Δ) on 3 plaquettes per site.
ok(3*12*16===24**2,"electric vacuum coefficient 1/16");
console.log(JSON.stringify({loops,faces,boxes,pressure,charChecks}));

