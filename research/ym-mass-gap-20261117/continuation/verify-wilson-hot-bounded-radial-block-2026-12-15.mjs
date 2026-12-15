import assert from "node:assert/strict";
const R=1.5;
assert(Math.abs(3+2/R**2-1.5*R**2-37/72)<1e-14);
let checks=0;
for(let i=1;i<=200;i++){
 const r=R*i/200;
 for(let j=1;j<=200;j++){
  const s=R*j/200,k=r*s/2;
  // Symmetric exact tilted uniform cosine on [-1,1] moments by power sums.
  const sum=d=>{let f=1,out=0;for(let n=0;n<26;n++){
   if((n+d)%2===0)out+=f/(n+d+1);
   f*=k/(n+1);
  }return out};
  const mu=sum(1)/sum(0),v=sum(2)/sum(0)-mu*mu;
  assert(mu>=0 && mu<=k/3 && v>=0 && v<=1/3+1e-13);
  assert((s/2)**2*v<=R*R/12+1e-13);
  assert((mu+k*v)/2<=R*R/6+1e-13);
  checks++;
 }
}
const integral=(a,b)=>{let result=0;for(let i=0;i<100000;i++){let r=a+(b-a)*(i+.5)/100000;result+=r*r*Math.exp(-1.5*r*r)*(b-a)/100000;}return result};
const tail=integral(R,9)/integral(0,9);
assert(tail>.07&&tail<.09);
for(const t of [6,8,10,12]){const h=1e-3;const v=x=>4*Math.log(x)-3*Math.log1p(-Math.exp(-x*x));assert((v(t+h)+v(t-h)-2*v(t))/(h*h)<-3.99/(t*t));}
console.log(JSON.stringify({checks,baselineTail:tail,capCurvature:37/72}));
