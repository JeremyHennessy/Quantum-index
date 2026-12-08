// Independent direct product-of-quaternion checks of the deterministic smoothness used in the estimate.
const q=(a,b,c,d)=>[a,b,c,d],I=q(1,0,0,0);
const norm=p=>Math.hypot(...p),add=(p,v)=>p.map((x,i)=>x+v[i]),sc=(r,p)=>p.map(x=>r*x);
const mul=([a,b,c,d],[w,x,y,z])=>q(a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w);
const inv=([a,b,c,d])=>q(a,-b,-c,-d);
const exp=([a,b,c,d])=>{const x=Math.hypot(b,c,d),l=x?Math.sin(x)/x:1;return q(Math.cos(x),b*l,c*l,d*l);};
const noise=(i,j,k)=>Math.sin(17*i+13*j+11*k);
let n=0, e=0,peak=0;
for(let i=1;i<=1536;i++){
 const u=[],v=[],base=[];
 for(let j=1;j<=4;j++){
   u.push(sc(2, q(0,noise(i,j,1),noise(i,j,2),noise(i,j,3))));
   v.push(sc(.23,q(0,noise(i,j,4),noise(i,j,5),noise(i,j,6))));
   base.push(exp(q(0,noise(i,j,7),noise(i,j,8),noise(i,j,9))));
 }
 function price(t){
  let P=I;
  for(let j=0;j<4;j++){
   const b=mul(exp(add(u[j],sc(t,v[j]))),base[j]);P=mul(P,j<2?b:inv(b));
  }
  return 1-P[0];
 }
 for(const h of [.0005,.01,.1,.5]){
  const observed=Math.abs(price(h)+price(-h)-2*price(0));
  const cost=h*h*v.map(norm).reduce((a,b)=>a+b,0)**2;
  if(observed>cost+1e-12)throw Error("second difference");
  peak=Math.max(peak,observed/cost);n++;
 }
}
for(let m=1;m<=32;m++)for(const beta of [1,8,64,512])for(const R of [0,1,10,1000]){
 const r=Math.sqrt(m/(24*beta)),cost=m*Math.log1p(R/r)+12*beta*r*r;
 if(Math.abs(cost-m*(Math.log1p(R*Math.sqrt(24*beta/m))+.5))>1e-10)throw Error("entropy cost");
 e++;
}
console.log({directCompactDifferences:n,entropyIdentities:e,peak});
