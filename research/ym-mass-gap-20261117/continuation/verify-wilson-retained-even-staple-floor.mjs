// node verify-wilson-retained-even-staple-floor.mjs
const ck=(b,m='check')=>{if(!b)throw Error(m)};
const close=(x,y,t=1e-11)=>ck(Math.abs(x-y)<=t*Math.max(1,Math.abs(x),Math.abs(y)),x+' != '+y);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
let exact=0,geometry=0,radial=0,second=0,controls=0;
for(let m=0;m<729;m++){
 let q=m;const w=Array.from({length:6},()=>{const v=q%3-1;q=Math.floor(q/3);return v}),W=w.reduce((a,b)=>a+b,0);
 const u=w.map(x=>24*x+W);if(w.some(x=>x))ck(u.some(x=>x));
 for(let s=0;s<6;s++){
  let z=0;for(let j=0;j<6;j++)if(j!==s)z+=6*(w[s]+w[j])-W;
  ck(z===u[s]);exact++;
 }
}
const quad=(t,p)=>{let s=0;const n=18000; // x=sqrt(t * (1-R)); Simpson
 for(let i=0;i<=n;i++){const x=Math.min(12,Math.sqrt(2*t))*i/n,y=x*x;
  s+=(i===0||i===n?1:i%2?4:2)*Math.exp(-y)*x*x*Math.sqrt(Math.max(0,2-y/t))*y**p;
 }return s};
for(const t of [12,20,40,80,140,250,400]){
 const a=quad(t,1)/quad(t,0)/t;ck(t**3*Math.abs(a-1.5/t+.375/t**2)<.7);radial++
}
for(const beta of [12,20,40,80,140])for(let sample=0;sample<20;sample++){
 const w=Array.from({length:6},(_,i)=>((sample+i*3)%11-5)/5),W=w.reduce((a,b)=>a+b,0);
 const A=Array.from({length:6},(_,i)=>{const s=(1+i)/Math.sqrt(115*beta),q=(sample+i*i)%7;return [Math.cos(s),Math.sin(s)*Math.cos(q),Math.sin(s)*Math.sin(q),0]});
 const S=[0,1,2,3].map(i=>A.reduce((s,v)=>s+v[i],0)),B=[0,1,2,3].map(i=>A.reduce((s,v,j)=>s+w[j]*v[i],0)),r=Math.hypot(...S);
 const D=A.map(a=>A.reduce((s,b)=>s+1-dot(a,b),0));
 const H=D.reduce((a,b)=>a+b,0)/2,Dw=dot(w,D),d=6;
 close(r*r,d*d-2*H);close(dot(S,B),d*W-Dw);geometry+=2;
 const b=beta*r,mean=1-quad(b,1)/quad(b,0)/b;
 const actual=beta*(W-mean*dot(S,B)/r);
 const lead=1.5*W/d+beta*(Dw/d-W*H/d**2);
 const approx=lead+beta*(Dw*H/d**3-1.5*W*H**2/d**4)+1.5*(-Dw/d**2+2*W*H/d**3)-.375*W/(beta*d**2);
 ck(Math.abs(actual-approx)*beta**2 <3);second++;
}
for(const w of [[1,-1,0,0,0,0],[1,1,1,1,1,1]]){
 const W=w.reduce((a,b)=>a+b,0),d=6,s=0;
 const coeff=Array.from({length:6},(_,j)=>j===s?0:(w[s]+w[j])/d-W/d**2).reduce((a,b)=>a+b,0);
 close(coeff,(d-2)*w[s]/d+W/d**2);ck(coeff>0);controls++;
}
console.log(JSON.stringify({exactSignedCoefficientChecks:exact,stapleGeometryChecks:geometry,isolatedRadialChecks:radial,secondOrderChecks:second,commonAndCompensatedControls:controls},null,2));
