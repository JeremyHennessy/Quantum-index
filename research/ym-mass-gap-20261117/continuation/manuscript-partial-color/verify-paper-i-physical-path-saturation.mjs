// Finite checks for mixed compact Gibbs derivatives; no claimed universal constants from numerics.
const ck=(x,m)=>{if(!x)throw Error(m)};
const eq=(a,b,t=1e-9)=>Math.abs(a-b)<=t*(1+Math.abs(a)+Math.abs(b));
const tau=2*Math.PI;
const jobs=[
 [0,0,1,0,0,0],[0.9,0.3,0.8,0.12,-0.64,0.42],
 [1,1,1,0,0,Math.PI],[0.02,0.5,0.1,-0.8,0.6,2.2],
 [0.83,0.83,0,0.31,-0.31,1.4],[0,0,0,0,0,0],
 [0.8,0,0.25,1.2,0.1,2.7],[0,0.9,0.7,0.3,1.7,2.2]
];
const n=128;
function runfft(r,i) {
 const N=r.length;
 for(let j=1,k=0;j<N;j++){
  let b=N>>1;for(;k&b;b>>=1)k^=b;k^=b;
  if(j<k){[r[j],r[k]]=[r[k],r[j]];[i[j],i[k]]=[i[k],i[j]];}
 }
 for(let l=2;l<=N;l*=2)for(let j=0;j<N;j+=l)for(let k=0;k<l/2;k++){
  let a=-tau*k/l,c=Math.cos(a),s=Math.sin(a),u=j+k,v=u+l/2;
  let br=c*r[v]-s*i[v],bi=s*r[v]+c*i[v];
  r[v]=r[u]-br;i[v]=i[u]-bi;r[u]+=br;i[u]+=bi;
 }
}
function fft2(w) {
 const r=w.map(x=>x.slice()),q=w.map(x=>new Float64Array(n));
 for(let x=0;x<n;x++)runfft(r[x],q[x]);
 const a=new Float64Array(n),b=new Float64Array(n);
 for(let y=0;y<n;y++){
  for(let x=0;x<n;x++){a[x]=r[x][y];b[x]=q[x][y]}
  runfft(a,b);
  for(let x=0;x<n;x++){r[x][y]=a[x];q[x][y]=b[x]}
 }
 return (x,y)=>[r[(x+n)%n][(y+n)%n],q[(x+n)%n][(y+n)%n]];
}
let cond=0,mixed=0,fourier=0,spectral=0,phase=0,partitions=0,incidence=0;
let maxAbs=0,maxTail=0;
for(const beta of [1,3,8,27,66]) for(const [A,B,C,a,b,c] of jobs){
 const w=[], dxy=[];
 const xs=Array.from({length:n},(_,i)=>i*tau/n);
 for(let x=0;x<n;x++){w.push(new Float64Array(n));dxy.push(new Float64Array(n));}
 const sums=Array.from({length:7},()=>Array.from({length:5},()=>[0,0,0,0]));
 let zw=0;
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){
  const ac=A*Math.cos(xs[x]+a),as=A*Math.sin(xs[x]+a);
  const bc=B*Math.cos(xs[y]+b),bs=B*Math.sin(xs[y]+b);
  const cc=C*Math.cos(xs[x]-xs[y]+c),cs=C*Math.sin(xs[x]-xs[y]+c);
  const weight=Math.exp(beta*(ac+bc+cc-A-B-C));w[x][y]=weight;zw+=weight;
  const fx=-as-cs,fy=-bs+cs,fxx=-ac-cc,fyy=-bc-cc,fxy=cc,fxxy=-cs,fxyy=cs,fxxyy=cc;
  dxy[x][y]=weight*(beta*fxxyy+beta**2*(fxx*fyy+2*fxy*fxy+2*fx*fxyy+2*fy*fxxy)
                  +beta**3*(fxx*fy*fy+fyy*fx*fx+4*fxy*fx*fy)+beta**4*fx*fx*fy*fy);
  if(y%19===0)for(let l=1;l<=5;l++){
   const z=sums[y/19][l-1],t=weight*fx**(2*l-2);
   z[0]+=t*beta*fx*fx;z[1]+=t*(2*l-1)*fxx;z[2]+=t;z[3]+=weight;
  }
 }
 for(const row of sums)for(let l=1;l<=5;l++){
   const [q,d,t,Z]=row[l-1];
   ck(Math.abs(q+d)<=1e-9*Z*(1+beta)*(1+A+C)**(2*l),"conditional circle integration by parts");
   ck(q<=t*(2*l-1)*(A+C)+1e-9*Z,"weighted gradient recurrence");
   cond++;
 }
 const F=fft2(w),D=fft2(dxy);
 ck(eq(F(0,0)[0],zw),"exact Fourier normalization");
 for(const [p,q] of [[0,0],[0,1],[1,0],[1,-1],[-2,3],[4,-4],[8,11],[-11,-6],[13,-9]]){
   const [r,i]=F(p,q),[s,t]=D(p,q),f=p*p*q*q;
   ck(Math.hypot(s-f*r,t-f*i)<=1e-8*zw*(1+beta**2),"mixed derivative paying both twists");
   mixed++;
 }
 if(A===0&&B===0&&C!==0) {
   for(let j=-12;j<=12;j++){
     const z=F(j,-j),q=F(j,j===0?1:j);
     ck(Math.hypot(...q)<1e-11*zw,"shared face Fourier off-diagonal support");
     const s=(k)=>{let t=1,v=1;for(let l=1;l<110;l++){t*=(beta*C/2)**2/(l*(Math.abs(k)+l));v+=t;}for(let i=1;i<=Math.abs(k);i++)v*=beta*C/(2*i);return v;};
     ck(eq(Math.hypot(...z)/zw,s(j)/s(0)),"independent Bessel convolution");
     phase++;
   }
 }
 let abs=0,tail=0;const h=Math.ceil(2*Math.sqrt(beta));
 for(let x=-40;x<=40;x++)for(let y=-40;y<=40;y++){
  let q=Math.hypot(...F(x,y))/zw;abs+=q;
  if(Math.abs(x)>h&&Math.abs(y)>h)tail+=q;
 }
 maxAbs=Math.max(maxAbs,abs/beta);maxTail=Math.max(maxTail,tail/beta);
 ck(abs/beta<32&&tail<=abs,"finite absolute-sum and resolved tail fixture");
 for(const k of [0,1,3,5,12,h,32]){
  let part=0;for(let x=-k;x<=k;x++)for(let y=-k;y<=k;y++)part+=Math.hypot(...F(x,y))/zw;
  ck(part<=Math.min(abs+1e-9,(2*k+1)**2+1e-9),"two-window cutoff envelope");
  fourier++;
 }
}
// Independent finite graph test: all term blocks require a common local edge, not just bounded degree.
const vars=[0,0,1,1,2,2,3,3];
function walk(i,blocks){
 if(i===vars.length){
   partitions++;
   const b=blocks.length,s=blocks.filter(q=>q.length===1).length;
   ck(2*b-s<=vars.length,"derivative single-slot accounting");
   const g=blocks.map(q=>q.join(",")).sort().join("|");
   ck(!enc.has(g),"partition encoding injectivity");
   enc.add(g);return;
 }
 const x=vars[i];
 for(const q of blocks){
   if(q.every(j=>Math.abs(vars[j]-x)<=1)){q.push(i);walk(i+1,blocks);q.pop();}
 }
 blocks.push([i]);walk(i+1,blocks);blocks.pop();
}
const enc=new Set();walk(0,[]);
for(let m=1;m<=80;m++){
 const adjacent=(i,j)=>Math.abs(i-j)===1;
 for(let i=0;i<m;i++)for(let j=0;j<i;j++)if(adjacent(i,j)){
    ck((i%2)!==(j%2),"conditional color separation");incidence++;
 }
}
for(let z=0;z<=110;z++){
 let D=0;for(let i=0;i<=z;i++)D+=(i+1)**2;
 ck(D===(z+1)*(z+2)*(2*z+3)/6,"SU(2) Casimir count");
 ck(D<=8*(1+Math.sqrt(z*(z+2)))**3,"three-dimensional Weyl envelope");
 spectral++;
}
console.log({cond,mixed,fourier,phase,partitions,incidence,spectral,maxAbs,maxTail});
