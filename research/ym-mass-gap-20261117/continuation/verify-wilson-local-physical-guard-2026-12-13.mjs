// Independent numeric controls for the physical guard proof (not a mass test).
const ck=(x,m)=>{if(!x)throw Error(m)}, ln=[0];
for(let i=1;i<=1024;i++)ln[i]=ln[i-1]+Math.log(i);
function logI(j,b){
 let s=1,t=1;for(let i=1;i<=2048;i++){t*=b*b/(4*i*(j+i));s+=t;if(i>b/2&&t<s*Number.EPSILON)break;}
 return j*Math.log(b/2)-ln[j]+Math.log(s);
}
let seed=0x58a32aa7;
const rng=()=>{seed=(1664525*seed+1013904223)>>>0;return (seed+.5)/2**32;};
let ratios=0,compensation=0,guard=0,symmetry=0;
for(const b of [.25,1,2.3,10,37,70,150,256]){
 const base=logI(1,b), co=Array.from({length:650},(_,n)=>base-logI(n+1,b));
 for(let n=1;n<=256;n++){
  const r=logI(n+1,b)-logI(n,b);
  ck(r>=-Math.asinh((n+1)/b)-1e-11&&r<=-Math.asinh((n+.5)/b)+1e-11,"Riccati bounds");
  const c=co[n],p=n*Math.asinh(n/b);ck(c>=p/4-1e-11&&c<=2*p+1e-11,"derived cost");ratios++;
 }
 for(let i=1;i<=420;i++){
  const a=280/289,n=1+Math.floor(180*rng()),s=3*n+Math.floor(70*rng());
  const D=4+Math.floor(32*rng());const parts=Array(D).fill(0);
  if(i%11===0)parts[0]=s;else for(let j=0;j<s;j++)parts[Math.floor(D*rng())]++;
  const sum=parts.reduce((t,k)=>t+co[k],0);
  ck(sum>=9*co[n]/280-1e-10&&(1-a)*co[n]-a*sum<=1e-10,"all color compensation");compensation++;
 }
}
const mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((x,v,i)=>x+v*b[i][j],0)));
const tp=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const sc=(a,s)=>a.map(r=>r.map(x=>x*s));
const sub=(a,b)=>a.map((r,i)=>r.map((v,j)=>v-b[i][j]));
const diag=(x,y)=>[[x,0],[0,y]];
const sp=(a,c)=>{const d=(a[0][0]+a[1][1])/2,h=Math.hypot((a[0][0]-a[1][1])/2,a[0][1]),x=d+h,y=d-h;if(h<1e-13)return diag(d**c,d**c);const l=(x**c-y**c)/(x-y),m=x**c-l*x;return [[l*a[0][0]+m,l*a[0][1]],[l*a[1][0],l*a[1][1]+m]];};
const top=a=>(a[0][0]+a[1][1])/2+Math.hypot((a[0][0]-a[1][1])/2,a[0][1]);
const lo=a=>(a[0][0]+a[1][1])/2-Math.hypot((a[0][0]-a[1][1])/2,a[0][1]);
for(let i=0;i<420;i++){
 const h=rng()*Math.PI/2, O=[[Math.cos(h),-Math.sin(h)],[Math.sin(h),Math.cos(h)]], a=.01+.935*rng(), s=1-a;
 const Ks=mul(mul(O,diag(.04+.95*rng(),.04+.95*rng())),tp(O)), U=mul(mul(O,diag(.14+.8*rng(),.14+.8*rng())),tp(O)), M=diag(.22+.75*rng(),.22+.75*rng()), X=mul(sp(U,.5),M), T=mul(mul(tp(X),Ks),X), star=top(mul(tp(X),X)), lam=top(T);
 const Q=mul(mul(tp(X),sp(Ks,s)),X);
 ck(lo(sub(sc(sp(T,s),star**a),Q))>=-1e-11,"localized Jensen");
 const lhs=sc(Q,1/lam),rhs=sc(sp(sc(T,1/lam),s),(star/lam)**a);
 ck(lo(sub(rhs,lhs))>=-1e-11,"physical normalization");
 guard++;
}
const qmul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const rot=(x,s=1)=>{const h=Math.hypot(...x),v=h===0?s:Math.sin(s*h)/h;return [Math.cos(s*h),...x.map(k=>k*v)];};
const rnd=x=>Array.from({length:3},()=>x*(rng()-.5));
for(let i=0;i<500;i++){
 const b=1+250*rng(),x=rnd(.45/Math.sqrt(b)),y=rnd(.45/Math.sqrt(b)),z=rot(rnd(7)),f=rot(rnd(7));
 const u=s=>qmul(qmul(rot(x,s),z),qmul(inv(f),rot(y,-s)))[0];
 const gain=(u(1)+u(-1))/2-u(0);
 ck(Math.abs(b*gain)<=b*(Math.hypot(...x)+Math.hypot(...y))**2/2+1e-11,"actual noncommuting Hessian");
 const w=s=>qmul(rot(x,s),rot(y,-s))[0];ck(Math.abs(w(1)-w(-1))<3e-15,"paired inversion symmetry");
 symmetry++;
}
console.log({ratios,compensation,guard,symmetry,uniformSufficientAlpha:280/289});
