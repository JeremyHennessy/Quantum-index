// Theorem is analytic; finite-grid tests use floating-point arithmetic.
let count=0;
function eq(a,b,t){if(Math.abs(a-b)>t)throw Error(JSON.stringify([a,b,t]));count++;}
const TAU=2*Math.PI;
function sample(n,theta,skip,shift=[0,0,0,0]){
 let sum=0,min=Infinity;
 for(let j=0;j<n**4;j++){
 let idx=j;const k=theta.map((_,l)=>{const w=((idx%n+shift[l])%n+n)%n;idx=Math.floor(idx/n);return w;});
 if(k.every((v,l)=>v===skip[l]))continue;
 const d=k.reduce((acc,v,l)=>acc+4*Math.sin((TAU*v+theta[l])/(2*n))**2,0);
 if(d<1e-25)return [-Infinity,0];
 min=Math.min(min,d);sum+=Math.log(d);
 }
 return [sum,min];
}
for(const n of [4,6,8,10,12]){
 const zero=[0,0,0,0], hop=[n-1,0,0,0], off=[.43,-1.8,2.4,.1], pi=[Math.PI,0,0,0];
 const z=sample(n,zero,zero), shifted=sample(n,[TAU,0,0,0],hop);
 eq(z[0],shifted[0],1e-8);eq(z[1],shifted[1],1e-12);
 eq(sample(n,[TAU,0,0,0],zero)[1],0,0);
 eq(sample(n,pi,zero)[0],sample(n,pi,hop)[0],1e-8);
 eq(sample(n,off,zero)[0],sample(n,off.map(v=>-v),zero)[0],1e-8);
 eq(sample(n,off,zero)[0],sample(n,off,zero,[2,-3,1,-1])[0],1e-8);
 const eps=1e-4, x=[TAU-eps,0,0,0],y=[TAU-eps/10,0,0,0];
 // Divide out the actual soft factor before comparing smooth parts.
 const soft=(t)=>4*Math.sin(t/(2*n))**2;
 const a=sample(n,x,zero)[0]-Math.log(soft(eps)),b=sample(n,y,zero)[0]-Math.log(soft(eps/10));
 eq(a,b,1e-4);
}
console.log({count,volumes:5});
