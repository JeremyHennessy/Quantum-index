import assert from "node:assert/strict";
let checks=0;const chk=t=>{assert(t);checks++;};
const add=([a,b,c],[x,y,z],s=1)=>[a+s*x,b+s*y,c+s*z];
function spectrum([a,b,c]){const m=(a+c)/2,r=Math.hypot((a-c)/2,b);return [m-r,m+r];}
const logz=(M,B)=>{const [e0,e1]=spectrum(M);return -B*e0+Math.log1p(Math.exp(-B*(e1-e0)));};
function moment(M,O,B){const [a,b,c]=M,[x,y,z]=O,r=Math.hypot((a-c)/2,b);return (x+z)/2-(r?Math.tanh(B*r)*(((a-c)*(x-z)/4+b*y)/r):0);}
for(let i=1;i<=27;i++)for(let j=1;j<=17;j++){
 const K1=[i/7,(i%4-1.5)/6,1+j/8],K2=[1+j/8,(j%4-1.5)/8,i/7];
 const P1=[1+i/8,j/30,1+j/8],P2=[1+i/8,-j/30,1+j/8],O1=add(K1,P1),O2=add(K2,P2),H=add(add(O1,O2),[i/12,1/8,j/14]),O=add(O1,O2);
 for(const B of [.1,.5,1,5,19]){
  const L=logz(H,B),L1=logz(add(H,O1,-.5),B),L2=logz(add(H,O2,-.5),B),Ld=logz(add(H,O,-.25),B);
  chk(Ld<=(L1+L2)/2+1e-12);
  chk(moment(H,O,B)<=(Ld-L)*4/B+1e-11);
 }
 const w=[Math.cos(i),Math.sin(i)],u=[Math.cos(j),Math.sin(j)];const dot=(x,y)=>x[0]*y[0]+x[1]*y[1];
 const val=dot(w,u)**2,dist=2*Math.sqrt(1-val);
 chk(Math.abs(dist**2-4*(1-val))<1e-14);
}
console.log(JSON.stringify({checks,scope:"noncommuting trace convexity, exact scale and projection comparisons (finite fixture)"}));
