/* Rooted shell orbit invariants on synthetic quaternion-vector tuples. */
const assert=(x,m)=>{if(!x)throw Error(m);},dot=(a,b)=>a.reduce((m,x,i)=>m+x*b[i],0);
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
let state=7;
const rand=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/2**32);
let checks=0;
for(let k=0;k<512;k++){
 const X=Array.from({length:3+k%14},()=>{const w=Math.sqrt(.1+rand());return [rand()-.5,rand()-.5,rand()-.5].map(v=>w*v);});const t=20*rand(),c=Math.cos(t),s=Math.sin(t);
 const Y=X.map(([a,b,d])=>[c*a-s*b,s*a+c*b,d]),Z=X.map(([a,b,d])=>[a,b,-d]);
 for(let i=0;i<X.length;i++)for(let j=0;j<X.length;j++){
  assert(Math.abs(dot(X[i],X[j])-dot(Y[i],Y[j]))<1e-12&&dot(X[i],X[j])===dot(Z[i],Z[j]),"Gram blind to orientation");
 }
 assert(Math.abs(det(...X.slice(0,3))-det(...Y.slice(0,3)))<1e-12&&Math.abs(det(...X.slice(0,3))+det(...Z.slice(0,3)))<1e-12,"chirality transforms");
 const [u,v,w]=[rand(),rand(),rand()].sort((a,b)=>b-a);
 assert(4*w*w<=4*(2**(-1/3))*(2*u*v*w)**(2/3)+1e-12,"mirror correction bound");
 checks++;
}
console.log(checks+" weighted orbit Gram/chirality controls passed");
