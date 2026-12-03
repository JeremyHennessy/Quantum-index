import assert from "node:assert/strict";
function eigen(m){
 const a=m.map(r=>[...r]),n=a.length;
 for(let j=0;j<200;j++){
  let x=0,y=1;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(Math.abs(a[u][v])>Math.abs(a[x][y])){x=u;y=v;}
  const c0=a[x][y];if(Math.abs(c0)<1e-12)break;
  const t=Math.atan2(2*c0,a[y][y]-a[x][x])/2,c=Math.cos(t),s=Math.sin(t);
  const d=a[x][x],e=a[y][y];a[x][x]=c*c*d-2*s*c*c0+s*s*e;a[y][y]=s*s*d+2*s*c*c0+c*c*e;a[x][y]=a[y][x]=0;
  for(let u=0;u<n;u++)if(u!==x&&u!==y){const f=a[u][x],g=a[u][y];a[u][x]=a[x][u]=c*f-s*g;a[u][y]=a[y][u]=s*f+c*g;}
 }
 return a.map((r,j)=>r[j]).sort((a,b)=>b-a);
}

const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const sub=(a,b)=>a.map((r,i)=>r.map((v,j)=>v-b[i][j]));
const norm=a=>Math.max(...eigen(a).map(Math.abs));
const hs=a=>Math.hypot(...a.flat());
const traceSqrt=(a,mu)=>eigen(a).reduce((s,z)=>s+Math.hypot(mu,z),0);
const g=(Y,E,mu)=>traceSqrt(add(Y,E),mu)-traceSqrt(Y,mu);
let seed=12403;
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
function sample(off){
 const a=Array.from({length:6},()=>Array(6).fill(0));
 for(let i=0;i<6;i++)for(let j=i;j<6;j++)if(((i<3)!==(j<3))===off)a[i][j]=a[j][i]=2*rand()-1;
 return a;
}
for(let i=0;i<384;i++){
 const Y=sample(false),Yp=sample(false),E=sample(true),Ep=sample(true),mu=norm(Y)+norm(E)+.01;
 const G=g(Y,E,mu);
 assert.ok(G+1e-9>=2**(-1.5)*hs(E)**2/(2*mu) && G<=hs(E)**2/(2*mu)+1e-9);
 assert.ok(Math.abs(G-g(Y,Ep,mu))<=hs(sub(E,Ep))*(hs(E)+hs(Ep))/(2*mu)+1e-9);
 assert.ok(Math.abs(G-g(Yp,E,mu))<=2/Math.PI*hs(E)**2*norm(sub(Y,Yp))/mu**2+1e-9);
}
console.log("384 finite cases for the contrast and both perturbation bounds.");
