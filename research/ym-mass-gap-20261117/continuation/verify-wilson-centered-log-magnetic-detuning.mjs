function main(){

const ok=(x,m)=>{if(!x)throw Error(m);};
const phi=x=>Math.abs(x)<1e-12?1:x/(2*Math.sinh(x/2));
let filters=0,norms=0,remainder=0,nonvanish=0;
for(const a of [0.005,0.1,0.6,1,2])for(let k=-250;k<=250;k++){
 const w=k/50,z=a*w;
 const v=phi(z);ok(v>=0&&v<=1+1e-14,"contractive coefficient");
 ok(1-v<=z*z*Math.cosh(z/2)/24+1e-14,"quadratic bound");filters++;
}
const integral=(q,r=1)=>{
 let w=0;const n=100000;
 for(let i=0;i<n;i++){const x=(i+.5)/n,t=x/(1-x);w+=(q/(q+t))**r;}
 return w/n;
};
const eigenLog11=(a,b,c)=>{
 const d=Math.hypot((a-c)/2,b),mean=(a+c)/2,lo=mean-d,hi=mean+d;
 if(d<1e-15)return Math.log(mean);
 return (Math.log(hi)+Math.log(lo))/2+(a-c)*(Math.log(hi)-Math.log(lo))/(4*d);
}
const ex=(s,g,h)=>{
 const t=s*h/2,d=s*Math.hypot(g,h/2),f=Math.abs(d)<1e-14?1:Math.sinh(d)/d;
 return [Math.exp(t)*(Math.cosh(d)-t*f),Math.exp(t)*s*g*f,Math.exp(t)*(Math.cosh(d)+t*f)];
};
const q0=1/1024;
for(const q of [q0,1/256,1/64,1/16,1/4,1/2,1]){
 const k=1/6-integral(q)+integral(q,2);
 for(const s of [0.004,0.007,0.012,0.02,0.035]){
  for(const g of [0.25,0.6,Math.SQRT2])for(const h of [-0.5,0.2,1]){
   const z=1+(Math.abs(h)+Math.hypot(h,2*g))/2;
   ok(Math.abs(s)*z<=.25,"small form budget");norms++;
   const evalSide=x=>{const [a,b,c]=ex(x,g,h);return eigenLog11(a,Math.sqrt(q)*b,q*c)};
   const err=(evalSide(s)-evalSide(-s))/(2*s);
   ok(Math.abs(err)<=20*s*s*z*z*z+1e-12,"uniform cubic centered control");remainder++;
   if(q===q0&&g===Math.SQRT2&&h===1){
     ok(Math.abs(err/(2*s*s)-k)<0.004&&k>5/48,"nonzero indirect high-intermediate defect");nonvanish++;
   }
  }
 }
}
return {filters,norms,remainder,nonvanish,q0Coefficient:1/6-integral(q0)+integral(q0,2)};
}
console.log(JSON.stringify(main(),null,2));
