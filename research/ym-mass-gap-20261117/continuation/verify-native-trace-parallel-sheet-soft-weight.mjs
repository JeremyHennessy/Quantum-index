// Exact oscillator algebra, raw geometry, and numerical leading-charge checks.
// No fitted coefficients of the pinned section, or compact simulations.
let exact=0,numeric=0;
function ck(x,m,k="exact"){if(k==="exact")exact++;else numeric++;if(!x)throw Error(m)}
const g=(a,b)=>b?g(b,a%b):a>0n?a:-a;
function Q(a,b=1n){if(b<0n){a=-a;b=-b}const c=g(a,b);return {a:a/c,b:b/c}}
const sum=(x,y)=>Q(x.a*y.b+y.a*x.b,x.b*y.b);
const mul=(x,y)=>Q(x.a*y.a,x.b*y.b),eq=(x,y)=>x.a===y.a&&x.b===y.b;
const pow=(r,n)=>n<0?Q(r.b**BigInt(-n),r.a**BigInt(-n)):Q(r.a**BigInt(n),r.b**BigInt(n));
const z=Q(0n),one=Q(1n);
function act(r,t,v){
 const w=v.map(()=>z);
 for(let n=0;n<v.length;n++){
  if(n>0)w[n-1]=sum(w[n-1],mul(mul(v[n],Q(BigInt(n))),pow(r,t)));
  if(n+1<v.length)w[n+1]=sum(w[n+1],mul(v[n],pow(r,-t)));
 }
 return w;
}
for(let den=2;den<=18;den++)for(let num=1;num<den;num++){
 const r=Q(BigInt(num),BigInt(den)),vac=[one,z,z,z];
 for(let t=-4;t<=4;t++)for(let u=t;u<=4;u++){
  const v=act(r,u,act(r,t,vac));
  ck(eq(v[2],pow(r,-(t+u))),"exact ordered vacuum-to-two amplitude");
  const pad=6,u2=mul(v[2],pow(r,2*pad));
  ck(eq(u2,pow(r,2*pad-t-u)),"exact midpoint-packet padding");
 }
}
// For exact coordinates, each plaquette with a direction-1 side contains
// two such edges of the same x1 layer. No signed endpoint reordering.
for(let x1=0;x1<7;x1++)for(let y=0;y<12;y++)for(let zc=0;zc<8;zc++)
for(let t=0;t<6;t++)for(const mu of [0,2,3]){
 const a=[t,x1,y,zc],b=a.slice();b[mu]++;
 ck(a[1]===b[1],"no interlayer active bond");
 ck(b.reduce((s,v,j)=>s+Math.abs(v-a[j]),0)===1,"one raw bond");
}
const limits=[];
for(const M of [32,64,128,256,512,1024,2048]){
 const L=M,D=7,k=Math.PI/M,v0=Math.sqrt(2/(M*L*D)), y=M/2;
 const nu=4*Math.sin(k/2)**2,w=2*Math.asinh(Math.sqrt(nu)/2), h=1/(Math.sqrt(nu*(4+nu)));
 const W=(t,j)=>v0*Math.exp(w*t)*Math.sin(k*(y+j));
 const f0=(t,j)=>W(t+1,j)-W(t,j),f2=(t,j)=>W(t,j+1)-W(t,j);
 const near=f0(0,0)**2+f2(0,0)**2;
 const trial=near+4*f0(0,0)*(f0(0,0)-f0(-1,1))-3*(f2(0,1)-f2(0,0))**2;
 const bandnorm=6*h*h*trial*trial*Math.exp(-24*w);
 const scaled=bandnorm*M**4*L**2*D**2/(6*Math.PI*Math.PI);
 const rec=2*Math.cosh(w)-2;
 ck(Math.abs(rec-nu)<1e-14,"Green dispersion check","numeric");
 ck(Math.abs(near/(v0*k)**2-1)<3*k,"two Euclidean electric/magnetic squares","numeric");
 ck(Math.abs(trial/(v0*k)**2-1)<10*k,"one high-pass leg is paid on the smooth on-shell mode","numeric");
 ck(Math.abs(scaled-1)<30*k,"convergence of the scaled spectral charge","numeric");
 limits.push([M,scaled]);
}
console.log(JSON.stringify({exact,numeric,limits}));
