let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
const sq=x=>x*x;
const pi=Math.PI;
function measure(h,g,u,v){
 const i=Math.round(h*u),j=Math.round(h*v),X=i/h,Y=j/h;
 let C=0,pi1=0,pi2=0,p12=0;
 for(let k=1;k<h;k++){
  const q=Math.sqrt(g)*Math.sin(pi*k/(2*h)),a=q/Math.hypot(1,q);
  const x=Math.sin(pi*k*i/h),y=Math.sin(pi*k*j/h);
  C+=x*y*a;pi1+=x*x/a;pi2+=y*y/a;p12+=x*y/a;
 }
 C*=2/h;pi1*=2/h;pi2*=2/h;p12*=2/h;
 const CC=-p12/(pi1*pi2-p12*p12);
 const a0=2/(pi*Math.sqrt(g));
 const b0=a0*Math.log(Math.sin(pi*(X+Y)/2)/Math.sin(pi*Math.abs(Y-X)/2));
 const limit=-Math.sqrt(g)*pi/8*(1/sq(Math.sin(pi*(X-Y)/2))-1/sq(Math.sin(pi*(X+Y)/2)));
 const ambient=1.5*C*C,retained=1.5*sq(C-CC),within=3*C*CC-1.5*CC*CC;
 ok(Math.abs(p12-b0)<13/h,"precision mixed limit");
 ok(Math.abs(C*h*h/limit-1)<(1.2/h),"ambient off-diagonal sine coefficient");
 ok(Math.abs(pi1-a0*Math.log(h))<2&&Math.abs(pi2-a0*Math.log(h))<2,"diagonal log budget");
 ok(within<0&&retained>ambient,"opposed conditional contributions");
 ok(Math.abs((retained+within)-ambient)<3e-15*retained+1e-19,"total covariance identity");
 return [h,g,CC,C,retained/ambient,pi1-a0*Math.log(h),pi2-a0*Math.log(h)];
}
const output=[];
for(const h of [256,1024,4096,16384])for(const g of [2,3,5])for(const [u,v] of [[.21,.63],[.31,.46],[.30,.75],[.45,.58]])
 output.push(measure(h,g,u,v));
console.log({checks,sample:output.slice(-2)});
