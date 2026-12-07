
const need=(q,m)=>{if(!q)throw Error(m)};
function angle(lam,q,p){
 let Z=0,Z0=0,M=0,M0=0,R=0, m=Math.round(lam/q);
 for(let k=0;k<1024;k++){
  const x=(k+.5)*Math.PI/1024,c=Math.cos(x),haar=(1-c)/2;
  const den=1-2*q*c+q*q, den2=1-2*p*c+p*p;
  const v=haar*Math.exp(m*(Math.log1p(-2*q*(1-c)/den)+Math.log1p(-2*p*(1-c)/den2)));
  const v0=haar*Math.exp(2*lam*(c-1));
  Z+=v;Z0+=v0;M+=v*(1+2*c);M0+=v0*(1+2*c);
  R+=v*(1/(1-q)+2*(c-q)/den);
 }
 return [M/Z,M0/Z0,R/Z];
}
let n=0;
for(const l of [.04,.16,.5,1,2,3]){
 const [m0,limit,tr]=angle(l,1e-5,1e-10);
 need(limit>0&&Math.abs(m0-limit)<.0002,"aggregate angular tilt");n++;
 need(Math.abs(tr-limit)<.0002,"thermal trace recovers first power");n++;
 const [ordinary,_,t]=angle(0,1e-5,1e-10);
 need(Math.abs(ordinary)<1e-13&&Math.abs(t/1e-5-1)<.00004,"Haar removes linear power");n++;
}
console.log(n+" diagnostics passed.");