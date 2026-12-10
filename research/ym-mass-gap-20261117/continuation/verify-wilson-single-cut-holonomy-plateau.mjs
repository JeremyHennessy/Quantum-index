// Node >=18. Arithmetic checks only; the regulator limit is proved in the companion.
const fail=(s)=>{throw Error(s)};
const near=(a,b,e=1e-9)=>{if(!(Math.abs(a-b)<=e))fail([a,b,e].join(' != '))};
const lambda=n=>n*(n+2);
const add=(a,b,sg=1n)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+sg*(b[i]??0n));
const mul=(a,b)=>{const r=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>r[i+j]+=x*y));return r};
const U=[[1n],[0n,2n]];for(let n=2;n<=110;n++)U.push(add(mul(U[1],U[n-1]),U[n-2],-1n));
let fusion=0, bessel=0, continuum=0;
for(let n=0;n<=50;n++){
  let a=mul(U[n],U[n]), r=[0n];for(let j=0;j<=n;j++)r=add(r,U[2*j]);
  a.forEach((x,i)=>{if(x!==r[i])fail('polynomial '+n+':'+i);fusion++});
}
// Positive Taylor series for I_n (the numbers are safely below overflow here).
function bSeries(z,n){
  let term=1;for(let j=1;j<=n;j++)term*=z/(2*j);
  let acc=term;for(let j=1;j<2500;j++){
    term*=(z*z/4)/(j*(n+j));acc+=term;
    if(term<1e-16*acc && j>z/2) return acc*Math.exp(-z);
  }fail('nonconvergent series');
}
// Independently evaluate definition by a periodic trapezoid, no recurrences/series.
function bIntegral(z,n){
  let s=0;const N=4096;for(let j=0;j<N;j++){const th=2*Math.PI*j/N;s+=Math.exp(-2*z*Math.sin(th/2)**2)*Math.cos(n*th);}
  return s/N;
}
const ms=(z,n,B)=>{
  let u=k=>k+z*B(z,k+1)/B(z,k);
  return z*(u(n+1)-u(1));
};
for(const z of [10,24,48,96,192,384,512])for(let n=0;n<=8;n++){
  near(bSeries(z,n),bIntegral(z,n),1e-13);
  near(ms(z,n,bSeries),ms(z,n,bIntegral),2e-8);
  if(n && !(ms(z,n,bSeries)>ms(z,n-1,bSeries)))fail('nonmonotonic score');
  if(z>=96 && n && Math.abs(ms(z,n,bSeries)-lambda(n)/2)>0.02*lambda(n)/2)fail('fixed-index limit');
  bessel++;
}
const grid=5000;
function compare(raw,m){
  const z=raw.reduce((s,x)=>s+x,0), p=raw.map(x=>x/z);
  const bar=p.reduce((s,x,i)=>s+x*m[i],0);
  let mean=0, v=0, j=0, j2=0;
  for(let i=1;i<grid;i++){
    const th=Math.PI*i/grid, sn=Math.sin(th), d=2*sn**2/grid, g=4*Math.cos(th)**2-1;
    let f=0,q=0;
    for(let k=0;k<p.length;k++){const u=Math.sin((k+1)*th)/sn;f+=p[k]*u*u;q+=p[k]*(m[k]-bar)*u*u;}
    mean+=q*d;v+=q*q/f*d;j+=q*g*d;j2+=g*g*f*d;
  }
  near(mean,0,1e-11);
  near(j,p[0]*bar,1e-11);
  near(j2,1+(1-p[0])+(1-p[0]-p[1]),1e-11);
  if(!(v>=j*j/3-1e-13 && v>0))fail('lower bound');
  const plateau=p.reduce((s,x,i)=>s+x*(m[i]-bar)**2,0);
  if(v>plateau+1e-13)fail('conditional Jensen');
  return {v,plateau,p0:p[0],p1:p[1]};
}
const rows=[];
for(const t of [.45,1,2,5,7,9]){
  const n=Array.from({length:38},(_,i)=>i);
  const phys=compare(n.map(i=>Math.exp(-t*lambda(i)/2)),n.map(i=>lambda(i)/2));
  if(t>=7){near(phys.v*Math.exp(3*t),9/4,0.002);near(phys.plateau*Math.exp(1.5*t),9/4,0.002);}
  for(const z of [48,96,192]){
    const N=Math.max(2,Math.round(t*z)), f=n.map(i=>Math.pow(bSeries(z,i+1)/bSeries(z,1),N));
    const v=compare(f,n.map(i=>ms(z,i,bSeries)));
    if(z===192 && Math.abs(v.v/phys.v-1)>.15)fail('bounded comparison disagreement');
    continuum++;
  }
  rows.push({t,oneCut:phys.v,plateau:phys.plateau});
}
console.log(JSON.stringify({exactPolynomialCoefficients:fusion,BesselComparisons:bessel,finiteContinuumComparisons:continuum,rows}));
