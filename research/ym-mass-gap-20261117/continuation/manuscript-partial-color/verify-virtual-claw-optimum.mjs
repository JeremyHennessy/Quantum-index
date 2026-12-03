// Node or JS engine. SU(2) Racah factorials use twice-spin integer arguments.
const F=[1n]; const fact=n=>{for(let k=F.length;k<=n;k++)F[k]=F[k-1]*BigInt(k);return F[n]};
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const rat=(a,b=1n)=>{const c=gcd(a,b);return [a/c,b/c]};
const add=([a,b],[c,d])=>rat(a*d+c*b,b*d);
const mul=([a,b],[c,d])=>rat(a*c,b*d);
const ratio=(a,b)=>rat(BigInt(a),BigInt(b));
const sum=xs=>xs.reduce((a,b)=>a+b,0);
function sq6(A,B,C,D,E,G){
  const trip=[[A,B,C],[A,E,G],[D,B,G],[D,E,C]];
  if(trip.some(([a,b,c])=>a+b<c||a+c<b||b+c<a||(a+b+c)%2))return [0n,1n];
  let delta=[1n,1n];
  for(const [a,b,c] of trip)delta=mul(delta,rat(fact((a+b-c)/2)*fact((a+c-b)/2)*fact((b+c-a)/2),fact((a+b+c)/2+1)));
  const x=trip.map(t=>sum(t)/2), y=[[A,B,D,E],[A,C,D,G],[B,C,E,G]].map(t=>sum(t)/2);
  let zsum=[0n,1n];
  for(let z=Math.max(...x);z<=Math.min(...y);z++){
    let d=1n;for(const i of x)d*=fact(z-i);for(const i of y)d*=fact(i-z);
    zsum=add(zsum,rat((z%2?-1n:1n)*fact(z+1),d));
  }
  return mul(delta,mul(zsum,zsum));
}
const prob=(n,a,b,J)=>mul(ratio((2*a+1)*(2*b+1),n+1),sq6(n,n,2*J,2*b,2*a,n));
function equal(a,b,msg){if(a[0]!==b[0]||a[1]!==b[1])throw Error(msg+' '+a+' != '+b)}
let blocks=0, marginals=0, zeros=0, small=0;
for(let n=1;n<=18;n++)for(let J=0;J<=n;J++){
 const p=Array.from({length:n+1},(_,a)=>Array.from({length:n+1},(_,b)=>prob(n,a,b,J)));
 const total=ps=>ps.reduce(add,[0n,1n]); equal(total(p.map(total)),[1n,1n],'normalization'); blocks++;
 for(let a=0;a<=n;a++){const want=ratio(2*a+1,(n+1)**2);equal(total(p[a]),want,'12 marginal');equal(total(p.map(row=>row[a])),want,'34 marginal');marginals+=2;}
 for(let q=0;q<n;q++)if(J>2*q){equal(total(p.slice(0,q+1).map(row=>total(row.slice(0,q+1)))),[0n,1n],'triangle support');zeros++;}
 if(J===2){equal(total(p.slice(0,2).map(row=>total(row.slice(0,2)))),ratio(6*(n-1)*(n+3),5*n*(n+1)**2*(n+2)),'q=1 correction');small++;}
}
const k=1/8,rho=2*Math.asin(k),d=rho,c=Math.cos(rho),s=Math.sin(rho);
const A=Math.acos(Math.tan(d/2)/Math.tan(rho)),G=Math.acos((Math.cos(d)-c*c)/(s*s));
const lens=(2*Math.PI-4*A*c-2*G)/(4*Math.PI);
let quad=0;
const N=200000;for(let i=0;i<N;i++){const r=(i+.5)*rho/N, v=(c-Math.cos(r)*Math.cos(d))/(Math.sin(r)*Math.sin(d));quad+=2*Math.acos(Math.max(-1,Math.min(1,v)))*Math.sin(r)*rho/N/(4*Math.PI);}
if(Math.abs(lens-quad)>1e-9)throw Error('lens disagreement');
console.log(JSON.stringify({blocks,marginals,zeros,small,lens,quad,limit:1-2*k*k+lens}));
