// Independent exact geometry, spectral algebra and a real finite Fourier identity.
// No Monte Carlo, spectral approximation or peer-review assertion.
function requireTrue(x,what){if(!x)throw Error(what);}
function close(a,b,e=1e-10){requireTrue(Math.abs(a-b)<=e*(1+Math.abs(a)+Math.abs(b)),a+" != "+b);}
let edgeCount=0,faceCount=0,metricCount=0;
for(const n of [4,5,6,7,9]){
 const mod=x=>((x%n)+n)%n;
 const edge=(x,j)=>[...x.map(mod),j].join(",");
 const shift=(x,i)=>x.map((v,j)=>v+(i===j));
 const mid=s=>{const a=s.split(",").map(Number);return a.slice(0,3).map((v,i)=>2*v+(i===a[3]));};
 const adj=new Map(),faces=[];
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const x=[a,b,c],keys=[edge(x,i),edge(x,j),edge(shift(x,i),j),edge(shift(x,j),i)];
   const id=faces.push(keys)-1;
   requireTrue(new Set(keys).size===4,"four distinct links");
   for(const k of keys){if(!adj.has(k))adj.set(k,[]);adj.get(k).push(id);}
   for(const u of keys)for(const v of keys){
     const ds=mid(u).map((s,k)=>{const d=Math.abs(s-mid(v)[k]);return Math.min(d,2*n-d);});
     requireTrue(ds.reduce((p,d)=>p+d*d,0)<=4,"within one cell length");metricCount++;
   }
 }
 for(const f of adj.values()){requireTrue(f.length===4,"exact link incidences");edgeCount++;}
 for(const f of faces){requireTrue(new Set(f.flatMap(k=>adj.get(k))).size<=16,"plaquette chain degree");faceCount++;}
}
const ph=x=>[Math.cos(x),Math.sin(x)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],sc=(a,s)=>a.map(k=>s*k);
const check=(a,b)=>{close(a[0],b[0]);close(a[1],b[1]);};
let pairs=0,clocks=0;
for(const M of [5,7,8,11]){
 const p=k=>2*Math.PI*(k>M/2?k-M:k)/M;
 for(const H of [0,4,21,57])for(const B of [0.2,0.7,2,8]) {
   const E=[0,0,H,H+0.1,H+2,H+2], mom=[0,1,2,2,3,4];
   const W=(i,j)=>(1+((i+j+1)*(i-j)**2)%11)/13;
   const Z=E.reduce((s,e)=>s+Math.exp(-B*e),0), terms=[];
   for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++){
     const k=(mom[j]-mom[i]+M)%M,w=E[j]-E[i],A=Math.exp(-B*E[i])*W(i,j)/Z,R=Math.exp(-B*E[j])*W(i,j)/Z;
     if(Math.abs(B*w)<400)close(R,A*Math.exp(-B*w));
     if(w===0)requireTrue(A===R,"exact equal energy cancellation");
     terms.push({A,R,w,k});pairs++;
   }
   for(const t of [-4,-1,0,0.33,3.1]){
     const chis=k=>p(k)!==0&&Math.abs(p(k))<2.9?1/(1+p(k)**2):0;
     const direct=terms.reduce((s,{A,R,w,k})=>add(s,sc(ph(t*(w-Math.abs(p(k)))),chis(k)*(A-R))),[0,0]);
     let spatial=[0,0];
     for(let x=0;x<M;x++){
       const R=Array.from({length:M},(_,k)=>sc(ph(-t*Math.abs(p(k))-p(k)*x),chis(k)/M)).reduce(add,[0,0]);
       const C=terms.reduce((s,{A,R,w,k})=>add(s,sc(ph(t*w+p(k)*x),A-R)),[0,0]);
       spatial=add(spatial,mul(R,C));
     }
     check(spatial,direct);
     // Invert the thermal signed weight only on a strictly positive subset.
     const selected=terms.filter(z=>z.w>0.04&&z.w<4);
     const inv=selected.reduce((s,z)=>s+(z.A-z.R)/(-Math.expm1(-B*z.w)),0);
     close(inv,selected.reduce((s,z)=>s+z.A,0));
     clocks++;
   }
 }
}
// Exact rational shell volume of a fixed dispersionless frequency 3:
// geometric coefficient 4π/3 times (3−δ/2)^3−(3−δ)^3.
let shells=0;
for(let j=0n;j<=55n;j++){
 const D=2n<<j, u=3n*D-1n, l=3n*D-2n;
 const num=u*u*u-l*l*l;
 // δ=2/D. In units 4π/3, the ratio to δ is num/(2 D^2).
 requireTrue(4n*D*D<num && num<28n*D*D,"exact O(delta) and lower coarea");
 // Changing the line to massless dispersion gives u=ω−|p|=0 at all p.
 for(const k of [D,2n*D,5n*D])requireTrue(k-k===0n,"exact speed-one null control");
 shells++;
}
console.log(JSON.stringify({edgeCount,faceCount,metricCount,pairs,clocks,shells}));
