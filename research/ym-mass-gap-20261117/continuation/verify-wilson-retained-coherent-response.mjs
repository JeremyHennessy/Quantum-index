const A=(v,m)=>{if(!v)throw Error(m)}, n2=x=>x.reduce((s,t)=>s+t*t,0);
const sum=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>sum(a,b.map(x=>-x)), mul=(a,s)=>a.map(x=>x*s);
const qmul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=q=>[q[0],-q[1],-q[2],-q[3]], qi=x=>{const r=Math.sqrt(n2(x));return [Math.cos(r),...mul(x,r?Math.sin(r)/r:1)]};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), dim=[0,1,2,3], O=[0,0,0,0];
function F(i,j,s){
  if(i===j)return [0,0,0];if(i>j)return mul(F(j,i,s),-1);
  return [((i+j+s)%7-3)/3,((2*i+3*j+s)%9-4)/4,((i+4*j+s)%11-5)/5];
}
const step=(x,j,k)=>x.map((v,i)=>i===j?v+k:v);
function link(x,m,sign,a,k){
 if(sign===-1)return inv(link(step(x,m,-1),m,1,a,k));
 let s=[0,0,0];for(const v of dim)if(v!==m)s=sum(s,sum(mul(F(v,m,k),a*a*x[v]/2),mul(F(v,m,k+3),a*a*a*x[v]*x[v]/7)));
 return qi(s);
}
let staples=0,local=0;
for(let k=1;k<=9;k++)for(const a of [1/16,1/32,1/64,1/128,1/256])for(const m of dim){
 const ue=link(O,m,1,a,k), refs=[];
 for(const v of dim.filter(x=>x!==m))for(const sign of [-1,1]){
  const q=inv(qmul(qmul(link(step(O,m,1),v,sign,a,k),link(step(step(O,m,1),v,sign),m,-1,a,k)),link(step(O,v,sign),v,-sign,a,k)));
  const err=sub(qmul(inv(ue),q).slice(1),mul(F(m,v,k),-sign*a*a));
  A(Math.sqrt(n2(err))<=5*a**3,"oriented Wilson plaquette transport");refs.push(q);staples++;
 }
 const B=refs.reduce(sum),rho=Math.sqrt(n2(B)),M=mul(B,1/rho),S=6-dot(ue,B);
 const q=dim.filter(x=>x!==m).reduce((s,v)=>s+n2(F(m,v,k)),0);
 A(Math.sqrt(n2(sub(M,ue)))<5*a**3,"first coherent vector preserved");
 A(Math.abs((6-rho)-a**4*q)<12*a**5+2e-14,"rho responds at the coherent energy");
 A(Math.abs(S-(6-rho)-rho*n2(sub(ue,M))/2)<2e-14,"exact star mode deficit");local++;
}
// Numerical radial quadrature uses z=sqrt(kappa(1-cos theta)); allows large kappa.
function radial(k){
 const n=5000,h=Math.min(10,Math.sqrt(2*k))/n;
 let I=[0,0,0];
 for(let i=0;i<n;i++){
 const z=(i+.5)*h,v=z*z,w=v*Math.exp(-v)*Math.sqrt(Math.max(0,2-v/k));
 I[0]+=w;I[1]+=w*v;I[2]+=w*v*v;
 }
 const X=I[1]/(I[0]*k),X2=I[2]/(I[0]*k*k);
 return {R:k*X-1.5,dR:X-k*(X2-X*X)};
}
let rad=0,star=0,faces=0;
for(const b of [16,32,64,128,256,1024]){
 for(const rho of [3,4.8,5.85,6]){
   const k=b*rho,r=radial(k);
   A(Math.abs(k*r.R+3/8)<.025,"second-order radial moment");
   A(Math.abs(k*k*r.dR-3/8)<.06,"differentiated radial tail");rad++;
 }
 for(const a of [.15,.24,.32]){
   const fs=[1/2,3/4,9/8], cs=fs.map(x=>Math.cos(a*a*x)),rho=2*cs.reduce((s,z)=>s+z,0),r=radial(b*rho),flat=radial(6*b);
   const delta=(r.R-flat.R)/b;
   A(Math.abs(b*b*delta/(6-rho)+3/(8*6*rho))<.002,"centered complete star O(beta^-2) correction");star++;
   const corrections=cs.map(x=>3*(x/rho-1/6));
   A(Math.abs(corrections.reduce((s,z)=>s+2*z,0))<1e-14,"exact first star correction cancels");
   A(Math.abs(corrections[0])>1e-5,"individual face correction survives");faces++;
 }
}
console.log(JSON.stringify({orientedStaples:staples,coherentLinkControls:local,radialMoments:rad,exactStarCancellations:star,individualFaceControls:faces}));
