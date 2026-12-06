// Run: node verify-wilson-adjacent-signed-action.mjs
// Stable continuum sums. Check 1/2+E[(z/sinh z)^2] separately by 1D quadrature.
const p=Math.PI, s=Math.sin, e=Math.exp, sh=Math.sinh, ch=Math.cosh;
let checks=0;
function assert(x,m){if(!x)throw Error(m);checks++}
function quad(f,max,N){let z=0;for(let k=0;k<N;k++)z+=f((k+.5)*max/N);return z*max/N}
function norm(m,a,b){
 if(!m)return [0,1,0,0];
 const v0=e(-2*m*a),v1=e(-2*m*(1-b));
 const q=m*e(-m*(b-a))/(2*(-Math.expm1(-2*m)));
 return [-q*(1-v0)*(1-v1),q*(1+v0)*(1+v1),q*(1-v0)*(1+v1),q*(1+v0)*(1-v1)];
}
function vals(T,z,a,b,f){
 const re=[0,0,0,0],im=[0,0,0,0];
 for(let n=-64;n<=64;n++){
  const theta=T*z,q=2*p*n+theta,w=q/T,g=norm(Math.abs(w),a,b);
  for(let j=0;j<4;j++){
   const m=g[j]*(j<2?1:Math.sign(w));
   re[j]+=m*Math.cos(q*f);im[j]+=m*Math.sin(q*f);
  }
 }
 const sq=re.map((r,i)=>r*r+im[i]*im[i]);
 return sq[0]+sq[1]-sq[2]-sq[3];
}
const g=z=>(z/sh(z))**2, w=z=>z**3/sh(z);
const exact=.5+quad(z=>g(z)*w(z),40,4000)/quad(w,40,4000);
for(const a of [.05,.2,.35,.47])for(const z of [.0001,.1,.6,1,2,5,10,40]){
 const q=norm(z,a,1-a);
 assert(Math.abs(q[0]**2+q[1]**2-q[2]**2-q[3]**2-g(z))<3e-12,'single-mode signed square');
}
function calc(T,a,f){
 let Z=0,E=0;
 for(let i=0;i<2400;i++){
  const z=(i+.5)*Math.min(40,p/T)/2400,u=s(T*z/2)**2;let d=u/(T*T);
  for(let k=1;k<=Math.ceil(50/T);k++){const v=u/sh(p*T*k/2)**2;if(v<1e-23)break;d/=1+v;}
  Z+=d;E+=d*vals(T,z,a,1-a,f);
 }
 return .5*vals(T,0,a,1-a,f)+E/Z;
}
assert(Math.abs(exact-(10.5-p*p))<1e-9,'closed form quadrature');
for(const a of [.12,.25,.38])for(const f of [.21,.5,.81]){
 const x=calc(.055,a,f),y=calc(.0275,a,f);
 assert(y>.5,'opposite-sign positive');
 assert(Math.abs(y-exact)<Math.abs(x-exact)+1e-10 && Math.abs(y-exact)<.012,'conditional coefficient limit');
}
console.log(checks+' checks passed; limiting opposite-sign conditional coefficient '+exact.toFixed(9));
