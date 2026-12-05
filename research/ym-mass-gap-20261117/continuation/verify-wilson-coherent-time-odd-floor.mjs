// Run: node verify-wilson-coherent-time-odd-floor.mjs
let moments=0, signChecks=0, covariance=0;
const close=(x,y)=>{if(Math.abs(x-y)>3e-8*Math.max(1,Math.abs(x),Math.abs(y))) throw Error(x+" != "+y);};
for(const u of [0,.25,.5,1,1.5,2,3,4]) for(const v of [0,.25,.5,1,1.5,2,3,4]){
 const h=u*v, A=u*u+v*v, N=4000;
 let Z=0,Y=0,S=0;
 for(let j=0;j<=N;j++){
  const x=-1+2*j/N, w=A-2*h*x;
  const a=(j===0||j===N?1:j%2?4:2)*Math.exp(h*(x-1));
  Z+=a; Y+=a*w; S+=a*w*w;
 }
 const mean=h?A-2*h/Math.tanh(h)+2:A, variance=h?4*(1-(h/Math.sinh(h))**2):0;
 close(mean,Y/Z);close(variance,S/Z-(Y/Z)**2);moments+=2;
 const c=variance/4-mean/2;
 if(h){
  close(c,-(A-2*h)/2+(h*(-Math.expm1(-2*h))/2-h*h)/Math.sinh(h)**2);
 }
 if((A>0&&!(c<0))||(A===0&&c!==0))throw Error("sign");
 signChecks++;
 for(let m=4;m<=64;m+=3){
  const d=Math.ceil(m/4), q=2-Math.sqrt(3);
  const G=(q**d+q**(m-d))/(Math.sqrt(12)*(1-q**m));
  const p=1/(2*m), same=-G-p, mixed=G-p;
  const raw=3*(same*same-mixed*mixed)+same*(Y/Z)/m+(S/Z-(Y/Z)**2)/(4*m*m);
  close(raw,(6-mean)*G/m+c/(m*m));covariance++;
 }
}
console.log(JSON.stringify({moments,signChecks,covariance}));
