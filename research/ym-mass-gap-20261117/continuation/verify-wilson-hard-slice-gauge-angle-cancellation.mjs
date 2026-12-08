let seed=97n,checks=0;
const z=()=>{seed=48271n*seed%2147483647n;return seed%31n-15n};
const dot=(a,b)=>a.reduce((r,v,i)=>r+v*b[i],0n);
function det(A){if(!A.length)return 1n;return A[0].reduce((s,a,j)=>s+(j%2?-1n:1n)*a*det(A.slice(1).map(r=>r.filter((x,i)=>i!==j))),0n);}
function eq(a,b){if(a!==b)throw Error(String(a)+' '+String(b));checks++;}
for(let i=0;i<1400;i++){
 const q=Array.from({length:4},z),d=Array.from({length:4},z);if(q[0]===0n)q[0]=1n;
 const B=[1,2,3].map(j=>q.map((_,k)=>k===j?q[0]:k===0?-q[j]:0n));
 const H=B.map(x=>B.map(y=>dot(d,d)*dot(x,y)-dot(d,x)*dot(d,y)));
 const E=B.map(x=>B.map(y=>dot(x,y)));
 eq(det(H)*dot(q,q),dot(d,d)**2n*dot(q,d)**2n*det(E));
}
let momentumChecks=0;
for(const n of [2,3,4,5,6,8])for(const th of [[0,0,0,0],[Math.PI,Math.PI,Math.PI,Math.PI],[-Math.PI,Math.PI,1.3,-2.2],[.4,-.3,1,Math.PI]]){
 for(let i=1;i<n**4;i++){
  let k=i;let normQ=0,normP=0,real=0;
  for(let j=0;j<4;j++){
   let r=k%n;k=Math.floor(k/n);if(r>n/2)r-=n;
   const q=2*Math.PI*r/n,p=q+th[j]/n;
   const uq=[Math.cos(q)-1,Math.sin(q)],up=[Math.cos(p)-1,Math.sin(p)];
   normQ+=uq[0]**2+uq[1]**2;normP+=up[0]**2+up[1]**2;real+=uq[0]*up[0]+uq[1]*up[1];
  }
  if(real<0.35*normQ||normP>7*normQ)throw Error([n,real,normQ,normP]);
  momentumChecks++;
 }
}
console.log({checks,momentumChecks});