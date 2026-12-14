// Character transfer and oscillator checks for the bounded-degree Wilson seam.
function need(x,m){if(!x)throw Error(m)}
const D=20;
function heat(u,s){return u.map((a,j)=>a*Math.exp(-2*j*(j+1)*s))}
function chi(u){
 const y=Array(D).fill(0);
 for(let j=0;j<D;j++){
  if(j+1<D)y[j+1]+=u[j];if(j>0){y[j]+=u[j];y[j-1]+=u[j];}
 }
 return y;
}
function series(u,s){let y=[...u],z=[...u];for(let m=1;m<=16;m++){z=chi(z).map(x=>x*s/m);y=y.map((x,j)=>x+z[j]);}return y}
function limit(l,t,k){let x=Array(D).fill(0);x[0]=1;for(let j=0;j<k;j++)x=series(heat(x,t/k),l/k);return x}
function discrete(l,t,k){let x=Array(D).fill(0);x[0]=1;for(let j=0;j<k;j++){const y=heat(x,t/k),z=chi(y);x=y.map((u,i)=>u+l/k*z[i]);}return x}
let limits=0,lower=0,scales=0;
for(const l of [.2,.7,1.2,2.0])for(const t of [0,.1,1,3,12]){
 const hi=limit(l,t,16000),lo=discrete(l,t,40000),f=t?(1-Math.exp(-4*t))/(4*t):1;
 const frac=hi[1]/hi[0];
 need(hi[0]>=1-1e-12&&frac>0,"endpoint positive");
 need(hi[1]>=l*f-1e-8&&frac>=Math.exp(-3*l)*l*f-1e-8,"one-insertion lower bound");lower++;
 need(Math.abs(lo[1]/lo[0]-frac)<.006,"finite chain / FK endpoint comparison");limits++;
 if(t>=1){need(frac<=3*l*Math.exp(3*l)/(4*t)+1e-8,"large transport bound");scales++;}
}
// Direct Fock combinatorics, comparing norms for each possible first color.
let oscillator=0;const rho=3-2*Math.sqrt(2),v2=.5;
for(let color=0;color<3;color++)for(const ell of [2,3,5,6]){
 const create0=[0,0,0].reduce((sum,n)=>sum+(n+1)*(n+2),0);
 const create1=[0,1,2].map(i=>i===color?1:0).reduce((sum,n)=>sum+(n+1)*(n+2),0);
 const a=v2/4*create0*rho**(2*ell),b=v2+v2/4*create1*rho**(2*ell);
 need(create0===6&&create1===10&&Math.abs((b-a)-v2*(1+rho**(2*ell)))<1e-15,"complete mark difference");
 oscillator++;
}
let graphs=0;
for(let M of [2,3,5,13,37]){
 const edges=new Set,deg=new Map;
 const pt=(x,y,z)=>[x,y,z].join(",");
 const add=(u,v)=>{const k=[u,v].sort().join("|");need(!edges.has(k),"unique edge");edges.add(k);for(const w of [u,v])deg.set(w,(deg.get(w)||0)+1)};
 for(let x=0;x<2*(M-1);x++)add(pt(x,0,0),pt(x+1,0,0));
 for(let i=0;i<M;i++){const x=2*i;const v=[pt(x,0,0),pt(x,1,0),pt(x,1,1),pt(x,0,1)];for(let j=0;j<4;j++)add(v[j],v[(j+1)%4]);}
 let faces=0;
 for(const p of deg.keys())for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const a=p.split(",").map(Number),b=a.slice(),c=a.slice(),d=a.slice();b[i]++;c[i]++;c[j]++;d[j]++;
  if([[a,b],[b,c],[c,d],[d,a]].every(pair=>edges.has(pair.map(x=>x.join(",")).sort().join("|"))))faces++;
 }
 need(faces===M&&Math.max(...deg.values())<=4,"actual bounded-degree geometry");
 graphs++;
}
console.log(JSON.stringify({limits,lower,scales,oscillator,graphs}));
