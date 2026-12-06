// Reproduction of fixed Gaussian-quotient coefficients and finite beta charts.
function I(n,b){
 let u=1;for(let j=1;j<=n;j++)u*=b/(2*j);
 let s=u;
 for(let j=1;j<=2048;j++){
   u*=b*b/(4*j*(n+j));s+=u;
   if(j>b&&Math.abs(u)<1e-17*Math.abs(s))return s;
 }
 throw Error("series cap");
}
function one(b,x,y){
 let k=0; const I0=I(0,b);
 for(let n=1;n<=Math.ceil(14*Math.sqrt(b));n++){
   const r=I(n,b)/I0;
   k+=r**4*Math.sin(n*x/Math.sqrt(b))*Math.sin(n*y/Math.sqrt(b));
 }
 return 4*k/(Math.sqrt(b)*Math.sqrt(Math.PI/2));
}
const P=x=>x**4/1536+3*x*x/64-7/32;
const e=x=>Math.exp(-x*x/8);
let n=0;
function assert(x){if(!x)throw Error("assertion "+n);n++}
for(const [x,y] of [[.5,1],[1,2],[2,4],[3,3],[6,4],[7,7]]){
 const d=x-y,s=x+y,G=e(d)-e(s),H=e(d)*P(d)-e(s)*P(s);
 const errs=[16,32,64,128].map(b=>Math.abs(b*(one(b,x,y)-G)-H));
 assert(errs.every(Number.isFinite));
 assert(errs[3]<.006);
 assert(errs[3]<errs[0]);
 console.log([x,y],errs);
}
for(let j=-100;j<=100;j++)for(let i=1;i<=16;i++){
 const x=j/4,h=i/16;
 // Centered exact quartic finite difference, arithmetic tested numerically.
 assert(Math.abs((P(x+h)+P(x-h)-2*P(x))/(h*h)-(x*x/128+3/32+h*h/768))<3e-8);
}
console.log({checks:n});
