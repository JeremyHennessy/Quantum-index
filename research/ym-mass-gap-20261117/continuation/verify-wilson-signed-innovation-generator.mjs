// Independent checks of the one-link identity (not a lattice simulation).
// Shifted axial partition versus independent conditional S^2 angular quadrature.
const ok=(x,s)=>{if(!x)throw Error(s)};
const close=(a,b,d,s)=>ok(Math.abs(a-b)<=d,s+": "+a+" vs "+b);
const add=(a,b)=>a.map((x,i)=>x+b[i]),sc=(s,a)=>a.map(x=>s*x);
const zero=[0,0,0,0],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const norm=a=>Math.hypot(...a),df=(a,b)=>add(a,sc(-1,b));
const nsh=1536;
const grid=Array.from({length:nsh+1},(_,i)=>{
 const t=Math.PI*i/nsh,y=2*Math.sin(t/2)**2,sin=Math.sin(t);
 return [y,sin,sin*sin*(i===0||i===nsh?1:i%2?4:2)];
});
const sinhc=x=>Math.abs(x)<1e-4?1+x*x/6+x**4/120:Math.sinh(x)/x;
function moments(k){
 let z=0,a=0,b=0,c=0;
 for(const [y,s,w] of grid){
  const x=w*Math.exp(-k*y);
  z+=x;a+=x*y;b+=x*y*y;c+=x*s*s/3;
 }
 return {logz:Math.log(z),logZ:k+Math.log(z),y:a/z,m:1-a/z,var:b/z-(a/z)**2,trans:c/z};
}
function geom(a,w){
 const S=a.reduce(add,zero),B=a.reduce((p,u,i)=>add(p,sc(w[i],u)),zero);
 const rho=norm(S),n=rho>1e-13?sc(1/rho,S):[1,0,0,0],proj=dot(B,n);
 const P=df(B,sc(proj,n)),bn=norm(P),r0=w.reduce((s,x)=>s+x,0)/6;
 return {S,B,rho,proj,bn,r0,H:norm(df(B,sc(r0,S)))**2};
}
function shifted(b,t,g){
 const kap=b*g.rho, w=b*norm(df(g.S,sc(t,g.B))), m=moments(kap);
 return moments(w).logz-m.logz+(w-kap)+t*b*g.proj*m.m;
}
function integrated(b,t,g){
 const kap=b*g.rho,m=moments(kap);let sum=0,z=0;
 for(const [y,s,w] of grid){
  const x=w*Math.exp(-kap*y);
  sum+=x*Math.exp(-b*t*g.proj*(m.y-y))*sinhc(b*t*g.bn*s);
  z+=x;
 }
 return Math.log(sum/z);
}
const unit=n=>sc(1/norm(n),n);
function aligned(beta,seed){
 return Array.from({length:6},(_,i)=>{
  const v=[(((seed+1)*(i+1))%7-3)/4,((i*5+seed)%11-5)/6,((i*i+3*seed)%9-4)/6];
  const q=dot(v,v)/beta;
  return [Math.sqrt(1-q),...sc(1/Math.sqrt(beta),v)];
 });
}
const controls=[
 [[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0]],
 [[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],unit([.2,0,-1,0])],
 Array.from({length:6},(_,i)=>unit([1,1+i/6,0,0]))
];
const flat=Array.from({length:6},()=>[1,0,0,0]);
const ws=[[1,1,-1,-1,-1,-1],[-1,1,-1,1,0,0],[.7,.3,.6,.15,-.5,.3],
          [1,1,1,1,1,1],[-.8,-.8,-.8,-.8,-.8,-.8]];
const ts=[-.12,-.07,.04,.105];
let sphere=0,bad=0,radial=0,signed=0,variance=0,mask=0,plateau=0;
let radialConst=0,signedConst=0;
for(const k of [0,.0001,.05,.5,1,3,6,12,32,64,128,256,1024,3072]){
 const a=moments(k);
 close(a.trans,k<1e-10?.25:a.m/k,k<.01?2e-11:2e-13,"integration by parts");
 ok(a.var>0&&a.trans>0,"all-angle covariance positive");sphere++;
}
function checkstar(b,a,w,isGood){
 const g=geom(a,w),fg=geom(flat,w),k=moments(b*g.rho),delta=Math.max(0,6-g.rho);
 const v=b*b*(g.proj*g.proj*k.var+g.bn*g.bn*k.trans),varFlat=b*b*fg.proj**2*moments(6*b).var;
 const radialHere=w.every(x=>x===g.r0)||w.every(x=>x===w[0]);
 const X=b*g.H/12;
 if(isGood){
  const denom=radialHere?delta/b:delta+b*delta*delta+1/b;
  ok(Math.abs(v-varFlat-2*X)<=Math.max(1e-11,6*denom),"covariance residual scaling");
  variance++;
 }
 for(const t of ts){
  const y=shifted(b,t,g),z=integrated(b,t,g),ft=shifted(b,t,fg);
  close(y,z,2e-10,"rotated partition vs direct conditional angle");
  ok(y>=-1e-10,"centered Jensen");
  if(!isGood){bad++;continue;}
  const eps=Math.abs(y-ft-t*t*X/(1-g.r0*t));
  if(radialHere){
   const div=t*t*delta/b;
   if(div>1e-10)radialConst=Math.max(radialConst,eps/div);
   ok(eps<=t*t*delta/b*2+3e-11,"radial stabilization");radial++;
  }else{
   const den=t*t*(delta+b*delta*delta+1/b);
   signedConst=Math.max(signedConst,eps/den);
   ok(eps<=4*den+2e-10,"signed all-angle expansion in good region");signed++;
  }
 }
}
for(const b of [8,12,16,32,64,128,256,512])
 for(let s=0;s<11;s++)for(const w of ws)checkstar(b,aligned(b,s),w,true);
for(const b of [1,4,8,16,32])for(const a of controls)for(const w of ws)checkstar(b,a,w,false);
for(const b of [128,512,2048]){
 const a=aligned(b,3),g=geom(a,ws[1]);
 ok(g.H*b/12>.1,"balanced retained term is not small in a coherent fixture");
 plateau++;
}
// Exact four-point conditional-covariance identity on a finite shared exterior control.
let ea=0n,eb=0n,eab=0n,eA=0n,eB=0n,eAB=0n,zz=0n;
for(const [a,b] of [[1n,2n],[3n,5n]])for(const x of [-1n,1n])for(const y of [-1n,1n]){
 const A=a*x,B=b*y;ea+=A*A;eb+=B*B;eab+=A*A*B*B;eA+=A;eB+=B;eAB+=A*B;zz++;
}
ok(!eA&&!eB&&!eAB&&zz*eab-ea*eb>0n,"pair contact and nonzero repeated covariance");
ok(zz*eab-ea*eb===16n*(1n-9n)*(4n-25n),"conditional variance covariance");
for(let n=1;n<=7;n++)for(const p of [2,3,5,13]){
 // Mixture of independent Bernoulli(1/p) indicators and a common all-bad
 // configuration with probability p^-n. This is not product exterior.
 const C=2/p,weights=Array.from({length:n},(_,i)=>(i+2)/5);
 let direct=0;
 for(let s=0;s<2**n;s++){
  const bit=Array.from({length:n},(_,i)=>Boolean(s&(1<<i)));
  const d=bit.filter(Boolean).length;
  const r=(1-p**(-n))*p**(-d)*(1-1/p)**(n-d)+(d===n?p**(-n):0);
  direct+=r*weights.reduce((a,w,i)=>a*(bit[i]?1+w:1),1);
 }
 const upper=weights.reduce((a,w)=>a*(1+C*w),1);
 ok(direct<=upper+1e-12,"correlated masks use joint bounds, not independence");mask++;
}
console.log(JSON.stringify({sphere,bad,radial,signed,variance,mask,plateau,radialConst,signedConst}));
