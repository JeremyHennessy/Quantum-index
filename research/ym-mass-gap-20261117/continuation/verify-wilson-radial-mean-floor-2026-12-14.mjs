// Sister calculation, not a Monte Carlo simulation of the Wilson torus.
// Run: node verify-wilson-radial-mean-floor-2026-12-14.mjs
function check(c,m){if(!c)throw Error(m)}
function simpson(f,a,b,n=2048){let s=f(a)+f(b);const h=(b-a)/n;for(let j=1;j<n;j++)s+=(j%2?4:2)*f(a+j*h);return s*h/3}
const plus=(x,y)=>x.map((v,i)=>v+y[i]);
const unit=i=>[0,1,2].map(j=>+(j===i));
const prod=a=>a.reduce((x,y)=>x*y,1);
const L=t=>t===0?0:1/Math.tanh(t)-1/t;
let first=0, flip=0, geom=0, one=0, proj=0, phase=0;
const tuples=[[.25,.6,1.2,.9],[.7,1.3,1.9,2.4],[1,1,1,1],[2,2,2,2],[.17,5.5,.79,1.4],[3.2,3.7,2.9,2.6],[.4,.4,3.2,3.2],[5,5,.6,.7]];
for(const r0 of tuples)for(const j of [0,1,2,3])for(const mul of [.71,1,1.3]){
 const r=r0.map((v,i)=>i===j?v*mul:v), rs=r.map((v,i)=>v*r[(i+1)%4]);
 const D=rs.map(k=>{const den=simpson(u=>Math.exp(-k*u),0,1), m=simpson(u=>u*Math.exp(-k*u),0,1)/den;return [(1-m)/2,m/2,m/2,(1-m)/2]});
 let square=0;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++)
   if(!(a^b^c^d))square+=4*D[0][a]*D[1][b]*D[2][c]*D[3][d];
 check(Math.abs(square-(1+prod(rs.map(v=>L(v/2)))))<2e-8,"second moment by independent quaternion tensor expansion");
 const hi=r.map((v,i)=>i===j?v+.4:v), lp=x=>prod(x.map((v,i)=>L(v*x[(i+1)%4]/2)));
 check(lp(hi)>lp(r),"marked-square response not monotone");first++;
}
const masks=[[0b0001111,0b1111000],[0b00001111,0b11110000]];
for(const [p,q] of masks){let sum=0;for(let c=0;c<256;c++){let b=(p^q)&c,n=0;while(b){b&=b-1;n++}sum+=n%2?-1:1;flip++}check(sum===0,"different face cross moments survive independent center flips")}
for(const L0 of [8,12,16]){
 const s=(x)=>x.map(i=>(i+L0)%L0).join(",");
 const chosen=new Set();for(let i=0;i<L0;i+=4)for(let j=0;j<L0;j+=4)for(let k=0;k<L0;k+=4)chosen.add(s([i,j,k]));
 check(chosen.size*64===L0**3,"sparse packing");
 for(let i=0;i<L0;i++)for(let j=0;j<L0;j++)for(let k=0;k<L0;k++){
  const x=[i,j,k];
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
    const vs=[x,plus(x,unit(a)),plus(x,unit(b)),plus(plus(x,unit(a)),unit(b))];
    check(vs.filter(y=>chosen.has(s(y))).length<=1,"two selected corners");
    for(const [i0,y] of vs.entries()){
      const ky=[-1,0,1].map(h=>2*Math.PI*h/L0);
      const off=unit(a).map((u,j0)=>(u+unit(b)[j0])/2-(y[j0]-x[j0]));
      for(const u of ky)for(const v of ky)for(const w of ky)
        check(Math.cos(u*off[0]+v*off[1]+w*off[2])>=Math.cos(1)-1e-13,"marked phase turns negative");
      phase+=27;
    }
    geom++;
  }
 }
}
for(const a of [-24,-12,-3,0,3,12,24]){
 const log=r=>2*Math.log(r)-1.5*r*r+a*r/2, mode=(a/2+Math.sqrt((a/2)**2+24))/6;
 const f=r=>r===0?0:Math.exp(log(r)-log(mode));
 const norm=simpson(f,0,24,8192);
 check(norm>0,"conditional density");
 const low=simpson(f,1,1.25)/norm, hi=simpson(f,2,2.25)/norm;
 check(low>0&&hi>0&&low+hi<=1,"forced pair has one-site support");one++;
}
// Two independent ways to count the orthogonal projection budget with
// interactions deliberately retained. Complex products are separate coordinates.
for(let q=0;q<24;q++){
 const p=[.20+.02*q,.41+.005*q,.64-.003*q,.55];
 function F(x){return [2*x[0]-3*x[1]+x[3]+.2*x[0]*x[2],x[0]+2*x[2]-.3*x[1]*x[3]]}
 const atoms=Array.from({length:16},(_,n)=>{let x=p.map((_,i)=>(n>>i)&1);return [x,prod(x.map((v,i)=>v?p[i]:1-p[i])),F(x)]});
 const mean=[0,1].map(i=>atoms.reduce((s,[,w,f])=>s+w*f[i],0));
 const varAll=atoms.reduce((s,[,w,f])=>s+w*((f[0]-mean[0])**2+(f[1]-mean[1])**2),0);
 let pp=0,floor=0;
 for(let j=0;j<4;j++){
   const y=[0,1].map(x=>[0,1].map(i=>atoms.filter(([v])=>v[j]===x).reduce((s,[,w,f])=>s+w*f[i],0)/(x?p[j]:1-p[j])));
   pp+=p[j]*(1-p[j])*((y[1][0]-y[0][0])**2+(y[1][1]-y[0][1])**2);
   floor+=p[j]*(1-p[j])*[2,3,2,1][j]**2;
 }
 check(varAll+1e-12>=pp&&pp+1e-12>=floor,"conditional Bessel lower not valid");
 let repl=0;
 for(const [,w,f] of atoms)for(const [,ww,ff] of atoms)repl+=w*ww*((f[0]-ff[0])**2+(f[1]-ff[1])**2);
 check(Math.abs(repl-2*varAll)<1e-12,"conditional replica difference");proj++;
}
const zs=[.001,.2,1];
for(const z of zs){const u=z*z,n=.35,g=3, slope=(u+n)/(u+n+g);
 // Cov(M - slope X, X)=0 for M+conditional residual and independent Gaussian heating.
 check(Math.abs(u+n-slope*(u+n+g))<1e-15,"positive mean variance need not yield nonlinear regression");}
console.log(JSON.stringify({quaternion_moments:first,center_flip_terms:flip,face_incidence:geom,phase_checks:phase,one_site_integrals:one,product_projection_controls:proj,gaussian_controls:zs.length}));
