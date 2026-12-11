// Independent scalar and thermal-matrix checks; actual operator bound is analytic.
// Node: node verify-wilson-full-kinetic-scale-residual.mjs
function fail(x,msg){if(!x)throw Error(msg)}
function logI(n,b){
 let w=n*Math.log(b/2);for(let j=2;j<=n;j++)w-=Math.log(j);
 let largest=w,total=1;
 for(let j=1;j<10000;j++){
  w+=2*Math.log(b/2)-Math.log(j)-Math.log(n+j);
  if(w>largest){total=total*Math.exp(largest-w)+1;largest=w;}
  else{
   total+=Math.exp(w-largest);
   if(w<largest-48&&4*j*(n+j)>b*b)break;
  }
 }
 return largest+Math.log(total);
}
const L=(n,b)=>n+b*Math.expm1(logI(n+1,b)-logI(n,b))+.5;
const lr=(n,b)=>logI(n+1,b)-logI(1,b);
function details(n,b){
 const D=L(n+1,b)-L(1,b),D1=L(2,b)-L(1,b);
 const e=n*(n+2)/2, dk=lr(1,b)*D/D1, le=lr(n,b),k=dk-le;
 return {D,D1,e,k,normalized:n>1?Math.abs(k)*b**3/e/((n+1)**2-4):0};
}
let bounds=0,tail=0,regime=0,noncommuting=0;
const bpoints=[2,4,8,16,32,64,96,128,256];
const ns=[0,1,2,3,4,7,12,20,40,80,160,320,512];
for(const b of bpoints)for(const n of ns){
 const {k,normalized,D}=details(n,b);
 fail(D>=-1e-10,'actual kinetic bias sign');
 fail(normalized<3.5,'uniform high-label calibrated residual');
 if(n<2)fail(Math.abs(k)<1e-11,'fundamental/vacuum exact matching');
 bounds++;
 for(const x of [1.1,1.25,1.5]) {
  const d=lr(n,x*b)-lr(n,b);
  const H=n*(n+2)/(b+n+1);
  fail(d+1e-11>=(x-1)*H/18,'positive kinetic strengthening');
  tail++;
 }
}
function cfDetails(n,b){
 const q=[];let t=0;
 for(let k=Math.max(n+2,2)+Math.ceil(3*b)+100;k>=1;k--){
  t=1/(2*(k+1)/b+t);if(k<=n+1||k<=2)q[k]=t;
 }
 const d=n+b*(q[n+1]-q[1]),f=1+b*(q[2]-q[1]);
 let r=0;for(let k=1;k<=n;k++)r+=Math.log(q[k]);
 return Math.log(q[1])*d/f-r;
}
for(const b of [256,512,1024,2048])for(const c of [.7,1.2,2.1,3.4,4.1]){
 const n=Math.round(c*Math.sqrt(b))-1, a=cfDetails(n,b);
 const want=n*(n+2)*((n+1)**2-4)/(12*b**3);
 fail(Math.abs(a/want-1)<.06,'sharp thermal-scale coefficient');
 regime++;
}
// For arbitrary real-symmetric error matrix in its transfer-energy coordinates,
// independently compare the padded source HS squared with the raw E^2 trace.
for(let k=0;k<80;k++){
 const N=10+2*(k%5), L=(k%(N/2-1))+.5, H=N/2-L;
 const s=Array.from({length:7},(_,i)=>Math.exp(-(.1+(k%11)*.012)*i));
 let a=0,b=0,Z=0,off=0;
 for(let i=0;i<s.length;i++){
  Z+=s[i]**N;
  for(let j=0;j<s.length;j++){
   const E=Math.sin((i+j+1)*(k+1.17))+.15*Math.cos(i*j+1),q=E*E;
   a+=s[i]**(2*L)*q*s[j]**(2*H); b+=s[i]**N*q;
   if(i!==j)off+=q;
  }
 }
 fail(off>0&&(a-b)/Z<1e-12,'normalized noncommuting same-period blank inequality');
 noncommuting++;
}
console.log(JSON.stringify({bounds,tail,regime,noncommuting}));
