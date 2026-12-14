// Exact source geometry with independent numerical Gaussian-projector checks.
// node verify-wilson-hot-native-kinetic-divergence-2026-12-14.mjs
function must(c,m){if(!c)throw Error(m)}
const v=(x,y,z)=>[x,y,z];
const plus=(x,y)=>x.map((a,i)=>a+y[i]);
const unit=i=>[0,1,2].map(j=>+(i===j));
let seed=20261214;
const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/2**32};
function quat(){const q=Array.from({length:4},()=>2*rand()-1),d=Math.hypot(...q);return q.map(x=>x/d)}
function adj([w,x,y,z]){return [1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)]}
function tr(a){return [a[0],a[3],a[6],a[1],a[4],a[7],a[2],a[5],a[8]]}
function mul(a,b){return a.map((_,j)=>{const i=Math.floor(j/3)*3,k=j%3;return a[i]*b[k]+a[i+1]*b[3+k]+a[i+2]*b[6+k]})}
function invert(a){const n=a.length,b=a.map((r,i)=>Float64Array.from([...r,...Array.from({length:n},(_,j)=>+(i===j))]));for(let i=0;i<n;i++){let q=i;for(let j=i+1;j<n;j++)if(Math.abs(b[j][i])>Math.abs(b[q][i]))q=j;
 must(Math.abs(b[q][i])>1e-8,"singular test graph");[b[i],b[q]]=[b[q],b[i]];
 const d=b[i][i];for(let r=i;r<2*n;r++)b[i][r]/=d;
 for(let j=0;j<n;j++)if(j!==i){const u=b[j][i];if(u)for(let r=i;r<2*n;r++)b[j][r]-=u*b[i][r];}}
 return b.map(r=>r.slice(n));}
function sum(x){return x.reduce((a,b)=>a+b,0)}
function graph(L){
 const pts=Array.from({length:L**3},(_,i)=>[Math.floor(i/L**2),Math.floor(i/L)%L,i%L]);
 const id=pt=>pt.reduce((a,b)=>a*L+(b+L)%L,0);
 const edges=pts.flatMap((x,i)=>[0,1,2].map(a=>({i,j:id(plus(x,unit(a))),o:adj(quat())})));
 return {pts,id,edges};
}
function projector({pts,edges}){
 const b=3*pts.length,g=Array.from({length:b},()=>new Float64Array(b));
 const rowsByEdge=edges.map(({i,j,o})=>Array.from({length:3},(_,s)=>[[3*i+s,1],...Array.from({length:3},(_,t)=>[3*j+t,-o[3*s+t]])]));
 for(const rows of rowsByEdge)for(const row of rows)for(const [i,p] of row)for(const [j,q] of row)g[i][j]+=p*q;
 const G=invert(g);
 const invErr=Math.max(...g.map((r,i)=>Math.max(...r.map((_,j)=>Math.abs(sum(r.map((p,t)=>p*G[t][j]))-(+(i===j)))))));
 must(invErr<2e-12,"bad matrix inversion");
 const t=pts.map((_,i)=>G[3*i][3*i]+G[3*i+1][3*i+1]+G[3*i+2][3*i+2]);
 const kinetic=rowsByEdge.map(rows=>.5*(3-sum(rows.map(row=>sum(row.flatMap(([i,p])=>row.map(([j,q])=>p*q*G[i][j])))))));
 return {t,kinetic};
}
let identities=0, gauges=0, phase=0;
for(const L of [3,4]){
 const g=graph(L),{pts,edges,id}=g,{t,kinetic}=projector(g);
 const gauge=pts.map(()=>adj(quat())), gg={...g,edges:edges.map(({i,j,o})=>({i,j,o:mul(mul(gauge[i],o),tr(gauge[j]))}))},r=projector(gg);
 for(let i=0;i<t.length;i++){must(Math.abs(t[i]-r.t[i])<3e-12,"local trace not gauge invariant");gauges++}
 for(let i=0;i<kinetic.length;i++){must(Math.abs(kinetic[i]-r.kinetic[i])<3e-12,"kinetic mean not gauge invariant");gauges++}
 const marks=[pts.map(()=>1),...Array.from({length:6},(_,u)=>pts.map((p,i)=>u<3?Math.cos(2*Math.PI*p[u]/L):u<5?Math.sin(2*Math.PI*(p[0]+p[u-3])/L):2*rand()-1))];
 for(const f of marks){
  const lap=pts.map((x,i)=>6*f[i]-sum([0,1,2].flatMap(d=>[1,-1].map(s=>f[id(plus(x,unit(d).map(v=>v*s)))]))));
  const lhs=sum(edges.map(({i,j},h)=>(f[i]+f[j])*kinetic[h]/2)), rhs=3*sum(f)+sum(lap.map((x,i)=>x*t[i]))/4;
  must(Math.abs(lhs-rhs)<3e-11,"full edge versus Laplacian trace");identities++;
 }
}
for(const L of [8,12,16,32,64,128]){
 const a=1/L;let norm=0;
 // sin(2*pi*x) on a fixed spatial torus has exact a^2 scaling of the discrete Laplacian.
 for(let i=0;i<L;i++){
 const u=j=>Math.sin(2*Math.PI*j/L);norm+=L*L*a**1.5*Math.abs(2*u(i)-u(i+1)-u(i-1));
 }
 must(norm<4*Math.PI**2*Math.sqrt(a)+1e-11,"fixed profile electric cost");
 const k=[2*Math.PI/L,-2*Math.PI/L,0];
 for(const [i,j] of [[0,1],[0,2],[1,2]]){
   const S=(x,y)=>[Math.cos(x*k[i]+y*k[j]),Math.sin(x*k[i]+y*k[j])];
   const [r,w]=[0,1].map(t=>(S(0,0)[t]+S(1,0)[t]+S(0,1)[t]+S(1,1)[t])/4);
   const c=Math.cos(k[i]/2)*Math.cos(k[j]/2);
   must(Math.abs(r-c*S(.5,.5)[0])+Math.abs(w-c*S(.5,.5)[1])<2e-14,"native plaquette smearing");phase++;
 }
}
console.log(JSON.stringify({projector_identities:identities,gauge_controls:gauges,profile_scales:6,face_phase_controls:phase}));
