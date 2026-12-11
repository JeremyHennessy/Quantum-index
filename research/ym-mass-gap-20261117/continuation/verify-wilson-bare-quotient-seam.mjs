// Internal double-precision cross-checks; analytic proof is separate.
const pi=Math.PI, b=pi/2;
const ck=(a,m)=>{if(!a)throw Error(m)};
function quad(f,l,u,n){let s=f(l)+f(u),h=(u-l)/n;for(let i=1;i<n;i++)s+=(i%2?4:2)*f(l+i*h);return s*h/3}
function imLogSeries(beta,m){
  const q=beta/2;let lt=m*Math.log(q);for(let i=1;i<=m;i++)lt-=Math.log(i);
  let a=lt;
  for(let k=1;k<8*beta+100;k++){lt+=Math.log(q*q/(k*(m+k)));const z=Math.max(a,lt);a=z+Math.log1p(Math.exp(-Math.abs(lt-a)));if(lt<a-43&&k>beta/2)break}
  return a;
}
const rate=r=>Math.hypot(1,r)-r*Math.asinh(r);
function imLogSaddle(beta,m){
 const r=m/beta,c=Math.hypot(1,r),j=Math.sqrt(beta*c);
 const v=quad(y=>{const t=y/j;return Math.exp(-2*beta*c*Math.sin(t/2)**2)*Math.cos(m*(Math.sin(t)-t))},0,Math.min(12,pi*j),2048);
 return beta*rate(r)+Math.log(v/(pi*j));
}
function cusp(beta,m){
 const j=quad(y=>{const x=y/beta;return Math.exp(-beta*Math.sin(x))*Math.cos(x)*Math.cos(m*x)},0,Math.min(beta*b,38),Math.max(2048,2*Math.ceil(14*m/beta)));
 return (m%4===1?1:-1)*4*j/(pi*beta);
}
const d=(beta,m)=>4*m/beta*Math.exp(imLogSeries(beta,m));
let haar=0,logs=0,asym=0,onsets=[],signs=0;
for(const beta of [0.25,0.75,1,2,5,8,16,64,128,256]){
 for(const m of [1,3,5,9,37,89,151,273,401,613]){
   ck(Math.abs(imLogSeries(beta,m)-imLogSaddle(beta,m))<2e-9,"independent Bessel log");logs++;
   if(beta<=8&&m<=151){
    const h=quad(x=>Math.exp(beta*Math.cos(x))*Math.sin(x)*Math.sin(m*x),0,b,16384)*4/pi;
    const divisor=Math.max(1,Math.exp(beta));
    ck(Math.abs(h-(d(beta,m)-cusp(beta,m)))/divisor<2e-10,"direct Haar coefficient");haar++;
   }
 }
}
let lo=1,hi=2;
for(let i=0;i<48;i++){const m=(lo+hi)/2;if(rate(m)>0)lo=m;else hi=m}
const r=(lo+hi)/2, alpha=Math.asinh(r), k=Math.sqrt(2*pi)/(pi*r*(1+r*r));
for(const beta of [32,64,128,256,512,1024,2048,4096]){
 const c=r*beta+Math.log(beta)/(2*alpha); let seen=null;
 for(let m=Math.max(1,4*Math.floor((c-14)/4)+1);m<=c+20;m+=4){
   if(d(beta,m)<cusp(beta,m)&&seen===null)seen=m;
 }
 ck(seen!==null&&Math.abs(seen-c)<7,"logarithmic onset");
 const far=4*Math.ceil((1.83*beta-1)/4)+1;
 ck(cusp(beta,far)>d(beta,far)&&cusp(beta,far+2)<0&&d(beta,far+2)-cusp(beta,far+2)>0,"alternating high-spin witness");signs+=2;
 for(const rho of [0.5,1,1.51,2.0,3.4]){
   const m=4*Math.ceil((rho*beta-1)/4)+1,x=m/beta;
   ck(Math.abs(cusp(beta,m)*pi*beta/4-1/(1+x*x))<12/(beta*beta),"scaled endpoint bound");asym++;
 }
 const m=4*Math.ceil((c+3*Math.log(beta)-1)/4)+1;
 const z=Math.max(0,cusp(beta,m)-d(beta,m))/m/(d(beta,1)-cusp(beta,1))*Math.exp(Math.min(beta,600))*Math.sqrt(beta);
 const stable=(cusp(beta,m)-d(beta,m))*Math.sqrt(beta)/(m*(4/beta*Math.exp(imLogSeries(beta,1)-beta)-cusp(beta,1)*Math.exp(-beta)));
 ck(Number.isFinite(stable)&&stable>0&&stable<1.1*k,"scaled negative size");
 if(beta<600)ck(Math.abs(z-stable)<1e-10,"scaled normalizer");
 if(beta>=1024)ck(Math.abs(stable/k-1)<0.08,"sharp constant witness");
 onsets.push({beta,firstInWindow:seen,offset:seen-c,scaledWitness:stable});
}
for(const lam of [-0.012,-0.006,0,0.1,0.5,1]){
 const eps=.012,p=(lam+eps)/(1+eps);
 ck(p>=0&&p<=1&&Math.abs(p-lam)<=eps+1e-14,"exact lazy repair");
}
for(const beta of [10,32,128,512]){
 const dn=Math.exp(imLogSeries(beta,1)-beta)*4/beta, bn=cusp(beta,1)*Math.exp(-beta);
 const predicted=cusp(beta,1)/(dn-bn);
 const ratio=Math.exp(imLogSeries(beta,3)-imLogSeries(beta,1))-cusp(beta,3)/(3*cusp(beta,1));
 ck(predicted>0&&Math.abs(ratio-4/3)<8/beta,"cosh comparison asymptotic");
}
console.log(JSON.stringify({haar,logs,asym,signs,onsets,root:r,limit:k,lazyChecks:6,coshChecks:4}));
