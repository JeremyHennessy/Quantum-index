const near=(a,b,t=1e-9)=>{if(Math.abs(a-b)>t)throw Error([a,b,t])};
const mode=d=>{const r=Math.exp(-2*Math.asinh(Math.sqrt(d)/2));return [6/(1+4/d)*((1-r)**2/4)**2,-2*Math.log(r)]};
function measure(n,k){
 const ds=Array.from({length:n},(_,j)=>4*Math.sin(Math.PI*(j+1)/(2*(n+1)))**2);
 let z=0;for(const a of ds)for(const b of ds){const [c,e]=mode(a+b);z+=c*Math.exp(-k*e)}return z/(n*n);
}
let count=0;
for(let n=1;n<=7;n++){
 const faces=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)faces.push({["h"+i+":"+j]:1,["v"+(i+1)+":"+j]:1,["h"+i+":"+(j+1)]:-1,["v"+i+":"+j]:-1});
 const G=faces.map(a=>faces.map(b=>Object.entries(a).reduce((s,[k,v])=>s+v*(b[k]??0),0)));
 for(let j=1;j<=n;j++)for(let k=1;k<=n;k++){
  const v=faces.map((_,i)=>Math.sin((Math.floor(i/n)+1)*j*Math.PI/(n+1))*Math.sin((i%n+1)*k*Math.PI/(n+1))),
   d=4-2*Math.cos(j*Math.PI/(n+1))-2*Math.cos(k*Math.PI/(n+1));
  G.forEach((row,i)=>near(row.reduce((s,g,t)=>s+g*v[t],0),d*v[i]));++count;
 }
}
function limitAperture(t){
 let z=0;for(let i=1;i<=100;i++)for(let j=1;j<=100;j++){
  const m=Math.hypot(i,j);z+=3/32*(Math.PI*m)**6*Math.exp(-2*Math.PI*t*m);
 }return z;
}
let checks=[];
for(const t of [0.25,0.5,1]){
 const n=1023,m=n+1,exact=limitAperture(t),v=m**8*measure(n,t*m);
 near(v/exact,1,0.04);checks.push(v/exact);
}
const k=160,n=2048,p=measure(n,k)*k**8,expected=945/(1024*Math.PI);
near(p/expected,1,0.10);
console.log({face_incidence_eigenchecks:count,aperture_ratios:checks,thermodynamic_quadrature_scaled:p,leading_constant:expected});
