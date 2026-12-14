const ok=(x,m)=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), norm=a=>Math.sqrt(dot(a,a));
const sc=(a,k)=>a.map(x=>x*k), add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>add(a,sc(b,-1));
const iv=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[x,y,z,w])=>[a*x-b*y-c*z-d*w,a*y+b*x+c*w-d*z,a*z-b*w+c*x+d*y,a*w+b*z-c*y+d*x];
const I=[1,0,0,0], prod=a=>a.reduce(mul,I), chi=a=>2*a[0];
function ex(v){let d=norm(v);return d?[Math.cos(d),...sc(v,Math.sin(d)/d)]:I}
function log(q){let w=q.slice(1),s=norm(w);return s?sc(w,Math.atan2(s,q[0])/s):[0,0,0]}
const clamp=(x)=>Math.max(-1,Math.min(1,x));
let geometry=0, gauge=0, adverse=0;
const vec=[[0.3,0.4,0.9],[0.7,-0.1,0.5],[-0.3,0.2,0.1],[0.4,0.75,-0.4]];
for(const h of [0.14,0.07,0.03,0.011,0.004]){
 for(const j of [0.15,0.5,0.86]){
  const A=vec.map(v=>sc(v,h)), gs=A.map(v=>ex(sc(v,j)));
  const U=[ex([0.42,0,0]),ex([0,0.28,0]),ex([0,0,0.39]),ex([0.2,-0.32,0.15])];
  const exact=U.map((u,k)=>prod([gs[k],u,iv(gs[(k+1)%4])]));
  const end=U.map((u,k)=>prod([ex(A[k]),u,iv(ex(A[(k+1)%4]))]));
  const geo=U.map((u,k)=>mul(ex(sc(log(mul(end[k],iv(u))),j)),u));
  ok(Math.abs(chi(prod(exact))-chi(prod(U)))<5e-14,"exact plaquette gauge orbit");gauge++;
  for(let k=0;k<4;k++){
   const x=A[k],y=prod([U[k],[0,...A[(k+1)%4]],iv(U[k])]).slice(1);
   const d2=norm(log(mul(ex(x),iv(ex(y)))))**2;
   const flat=norm(sub(x,y))**2;ok(Math.abs(d2-flat)<=2*dot(x,x)*dot(y,y)+1e-14,"mixed squared distance");
   ok(norm(sub(geo[k],exact[k]))<=2*norm(x)*norm(y)+1e-14,"gauge/geodesic path");
   geometry++;
  }
  ok(Math.abs(chi(prod(geo))-chi(prod(U)))<=8*h*h,"quadratic plaquette debit");
  const wrong=exact.slice();wrong[0]=mul(gs[0],U[0]);
  ok(Math.abs(chi(prod(wrong))-chi(prod(U)))>0.03*h,"single missing rotation adverse");adverse++;
 }
}
// Haar coordinates (cos rho cos alpha, cos rho sin alpha, sin rho cos psi, sin rho sin psi).
// Integrate exact positive SU(2) bridge density after averaging the transverse angle psi.
function shape(theta,t,ref){
 const sn=Math.sin(theta);
 if(Math.abs(theta)<1e-12)return Math.exp(ref/(4*t));
 let v=0;
 for(let k=-2;k<=2;k++){
  const d=theta-2*Math.PI*k;v+=d*Math.exp((ref-d*d)/(4*t))
 }
 return v/sn
}
function moments(beta,s,d){
 const scale=Math.sqrt(beta*s*(1-s)),O=96,range=9,g=[Math.cos(s*d),Math.sin(s*d)];
 let Z=0,X=0,Y=0,M2=0;
 for(let i=0;i<O;i++)for(let j=0;j<O;j++){
  const a=s*d+scale*(-range+2*range*(i+0.5)/O),r=scale*range*(j+0.5)/O;
  if(r>=Math.PI/2)continue;
  const x=Math.cos(r)*Math.cos(a),y=Math.cos(r)*Math.sin(a);
  const p=shape(Math.acos(clamp(x)),beta*s,(s*d)**2)
         *shape(Math.acos(clamp(x*Math.cos(d)+y*Math.sin(d))),beta*(1-s),((1-s)*d)**2);
  const w=p*Math.sin(r)*Math.cos(r);Z+=w;X+=w*x;Y+=w*y;M2+=w*(2-2*(x*g[0]+y*g[1]));
 }
 return [Math.hypot(X/Z-g[0],Y/Z-g[1]),M2/Z];
}
let bridge=0,maxBias=0,maxSquare=0;
for(const d of [0,0.12,0.36,0.48])for(const t of [0.008,0.002,0.0005])for(const s of [0.02,0.13,0.5,0.77,0.97]){
 const [bias,sq]=moments(t,s,d);maxBias=Math.max(maxBias,bias/t);maxSquare=Math.max(maxSquare,sq/t);
 ok(bias<=t&&sq<=2*t,"uniform-time bridge check");bridge++;
}
let tv=0;
for(let j=0;j<32;j++){
 const w=[1,1+j,3+j,100-j],h=[0,0.13*j,-0.05*j,0.015*j],Z=w.reduce((a,b)=>a+b,0);
 const q=w.map(v=>v/Z),z=q.reduce((a,v,k)=>a+v*Math.exp(h[k]),0),p=q.map((v,k)=>v*Math.exp(h[k])/z);
 const E=u=>dot(u,h),A=u=>dot(u,h.map(Math.abs)),err=0.5*sub(p,q).reduce((a,x)=>a+Math.abs(x),0);
 ok(E(q)<=Math.log(z)+1e-14&&Math.log(z)<=E(p)+1e-14&&err<=(A(p)+A(q))+1e-14,"two-sided log normalization");tv++;
}
console.log({geometry,gauge,adverse,bridge,maxBias,maxSquare,tv});
