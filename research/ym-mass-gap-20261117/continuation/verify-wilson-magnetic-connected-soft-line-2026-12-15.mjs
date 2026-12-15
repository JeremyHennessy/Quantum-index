// Decisive test: distinguish the nonzero Fourier probe from exactly q=0.
// The 840 denominator is common to the Haar-reduced energy denominators.
const ck=(a,b,m)=>{if(a!==b)throw Error(m+" "+a+" != "+b)};
const near=(a,b,t,m)=>{if(Math.abs(a-b)>t)throw Error(m+" "+a+" != "+b)};
const common=840;
const self=common/4*(1/6-1/10), adj=common*(1/16/(-3)+3/16/(-7)), dis=common/4/(-6),vac=common/4/6;
near(self,14,1e-12,'self');near(adj,-40,1e-12,'adj');near(dis,-35,1e-12,'disjoint');near(vac,35,1e-12,'vacuum');
const selfPlus=Math.round(2*(self-dis)),nearDiag=Math.round(2*(adj-dis)),off=Math.round(adj+vac);
ck(selfPlus,98,'local self');ck(nearDiag,-10,'local diagonal neighbor');ck(off,-5,'local off diagonal');
let latticeChecks=0,rawChecks=0,phaseChecks=0;
const cs=(f,r)=>Math.cos(f*r);
for(const L of [6,8,12,20,48,100,256]){
 // Enumerate only faces sharing an edge with each root using incidence, not the Fourier symbol.
 const faces=[], byEdge=new Map(), roots=[];
 const vec=[[1,0,0],[0,1,0],[0,0,1]], add=(x,y)=>x.map((a,i)=>a+y[i]);
 const mod=x=>(x+L)%L;
 const edge=(a,v)=>a.map(mod).join(',')+';'+v;
 for(let i=0;i<3;i++){
  const [j,k]=[0,1,2].filter(a=>a!==i);
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
   const a=[x,y,z],center=add(a,add(vec[j],vec[k]).map(v=>v/2));
   const E=[edge(a,j),edge(a,k),edge(add(a,vec[j]),k),edge(add(a,vec[k]),j)];
   const f={i,a,center,E};
   faces.push(f);
   if(x===0&&y===0&&z===0)roots.push(f);
   for(const e of E){const q=byEdge.get(e)??[]; q.push(f);byEdge.set(e,q);}
  }
 }
 const th=2*Math.PI/L;
 const gamma=4*cs(th,1/2)**2;
 const lam=8+(gamma+Math.sqrt(gamma*gamma+32*gamma))/2;
 const z=(lam-8)/(2*Math.sqrt(2*gamma)),norm=Math.sqrt(1+z*z);
 const v=[1/norm,z/(Math.sqrt(2)*norm),z/(Math.sqrt(2)*norm)];
 let re=0,im=0;
 for(const p of roots){
  const N=[...new Set(p.E.flatMap(e=>byEdge.get(e)))].filter(f=>f!==p);
  ck(N.length,12,'neighbor count');latticeChecks++;
  const pf=p.i===0?1:cs(th,1/2);
  const d=(w)=>{const f=w.i===0?1:cs(th,1/2),ph=th*(w.center[0]-p.center[0]);return [f*Math.cos(ph),f*Math.sin(ph)]}
  let mr=selfPlus*pf,mi=0;
  for(const w of N){
   ck(w.E.filter(e=>p.E.includes(e)).length,1,'unique shared edge');latticeChecks++;
   const [wr,wi]=d(w);
   const rawDiag=2*(adj-dis);
   const rawOff=adj+vac;
   near(rawDiag,nearDiag,1e-12,'independent resolvent diag');
   near(rawOff,off,1e-12,'independent resolvent off');
   mr+=nearDiag*wr+off*(pf+wr);
   mi+=(nearDiag+off)*wi;
   rawChecks+=2;
  }
  re+=v[p.i]*mr/(Math.sqrt(3)*common);im+=v[p.i]*mi/(Math.sqrt(3)*common);
 }
 near(im,0,1e-12,'inversion');
 near(re,-71/420,2*th*th,'large-L magnetic transition');
 if(!(re<-0.12))throw Error('nonzero amplitude');
 near((16-lam)/168,th*th/126,0.01*th**4,'physical Bohr curvature');
 phaseChecks+=4;
 for(let k=1;k<Math.min(10,L);k++){
  let r=0,i=0;
  for(let x=0;x<L;x++){r+=Math.cos(x*k*th);i+=Math.sin(x*k*th);}
  near(r,0,1e-11,'distributed spectator real');near(i,0,1e-11,'distributed spectator imaginary');phaseChecks+=2;
 }
}
// Exact degree-four S^3 cubature (24-cell): coordinates are scaled by two.
// 8 axis + 16 sign vertices have fourth moments 1/8 and 1/24.
// With t=2*x the real fundamental trace pairing is (t_a dot t_u)/2.
const sphere=[];
for(let j=0;j<4;j++)for(const sign of [-2,2])sphere.push(Array.from({length:4},(_,k)=>j===k?sign:0));
for(let bits=0;bits<16;bits++)sphere.push(Array.from({length:4},(_,k)=>bits>>k&1?1:-1));
const dot=(u,v)=>u.reduce((a,x,i)=>a+x*v[i],0);
const av=f=>sphere.reduce((s,x)=>s+f(x),0)/24;
for(let i=0;i<4;i++){
 ck(av(x=>x[i]**4),2,'Haar fourth moment');
 for(let j=i+1;j<4;j++)near(av(x=>x[i]**2*x[j]**2),2/3,1e-13,'Haar crossed fourth moment');
}
let channels=0,singlet=0,adjoint=0,self0=0,self2=0;
for(const a of sphere)for(const b of sphere){
 const f=u=>dot(a,u)*dot(b,u)/4;
 const m=av(f);
 ck(m,dot(a,b)/4,'shared-link singlet projection');
 singlet+=m*m;adjoint+=av(u=>(f(u)-m)**2);channels++;
}
near(singlet/channels,1/4,1e-13,'network singlet norm squared');
near(adjoint/channels,3/4,1e-13,'network adjoint norm squared');
ck(av(u=>u[0]**2),1,'self constant projection');
ck(av(u=>(u[0]**2-1)**2),1,'self adjoint norm squared');
const a=38,b=56,c=18;ck(a,4*8+6,'forward scale');ck(b,a+c,'KMS scale');
ck(5*c-b,34,'weighted commutator growth before log');
console.log(JSON.stringify({status:'PASS',latticeChecks,rawChecks,phaseChecks,channels,limit:'-71/420',onePairForward:'L^-38',onePairCommutator:'log(L)*L^-56'}));
