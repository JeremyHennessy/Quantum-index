// Numerical geometry + exact rational moment identities; not an interacting simulation.
import assert from "node:assert/strict";
const vec=(a,b,c)=>[a,b,c],dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const close=(x,y)=>assert.ok(Math.abs(x-y)<2e-10*(1+Math.abs(y)));
let pol=0,boost=0,moments=0,opt=0;
for(let j=1;j<=601;j++){
 const theta=Math.PI*j/602,n=vec(0,0,1),k=vec(1,0,0),l=vec(Math.cos(theta),Math.sin(theta),0),z=dot(k,l);
 const a=[n,cross(n,k)],b=[n,cross(n,l)];let plus=0,minus=0,mix=0;
 for(const u of a)for(const v of b){
  const E=dot(u,v),B=-dot(cross(k,u),cross(l,v));
  plus+=(E+B)**2;minus+=(E-B)**2;mix+=(E+B)*(E-B);
 }
 close(plus,2*(1-z)**2);close(minus,2*(1+z)**2);close(mix,0);pol++;
}
for(let i=1;i<=300;i++)for(let j=0;j<=100;j++){
 const h=i/301,u=2*j/100-1,k=(1+h*u)/2,l=(1-h*u)/2;
 const z=(h*h-k*k-l*l)/(2*k*l);
 close(k*l*(1-z),(1-h*h)/2);
 close(k*l*(1+z),h*h*(1-u*u)/2);boost++;
 const A=(1-h*h)**2,B=(8/15)*h**4,t=(A-B)/(A+B);
 close(((1-t)**2*A+(1+t)**2*B)/4,A*B/(A+B));opt++;
}
for(let m=0n;m<=300n;m++){
 const a=2n*m+3n,b=a+2n,c=b+2n;
 const radial=a*b-2n*a*c+b*c;
 assert.equal(radial,8n);
 assert.equal((8n*a*b)*radial,64n*a*b);
 moments++;
}
console.log(JSON.stringify({pol,boost,moments,opt}));
