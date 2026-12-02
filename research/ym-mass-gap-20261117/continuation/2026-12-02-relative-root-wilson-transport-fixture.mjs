/* Finite harmonic flux and SO(3) tensor moment cross-checks; not a Wilson simulation. */
const assert=(x,m)=>{if(!x)throw Error(m);};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const det=([a,b,c])=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const p=[[0,1,2,1],[0,2,1,-1],[1,0,2,-1],[1,2,0,1],[2,0,1,1],[2,1,0,-1]];
let seed=0x1bfc60;const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32);
for(let test=0;test<400;test++){
 const T=3+test%20,k=test%5===0?0:(.002+2*rnd()),w=Math.acosh(1+k/2),u=2*rnd()-1,v=2*rnd()-1;
 const J=k===0?1/T:Math.sinh(w)/Math.sinh(T*w);
 const y=Array.from({length:T+1},(_,i)=>k===0?u+(v-u)*i/T:(Math.sinh((T-i)*w)*u+Math.sinh(i*w)*v)/Math.sinh(T*w));
 const f=(u,v)=>{const x=Array.from({length:T+1},(_,i)=>k===0?u+(v-u)*i/T:(Math.sinh((T-i)*w)*u+Math.sinh(i*w)*v)/Math.sinh(T*w));return (x.slice(1).reduce((s,z,i)=>s+(z-x[i])**2,0)+k*x.slice(1,-1).reduce((s,z)=>s+z*z,0))/2;};
 assert(y.slice(1,-1).every((z,i)=>Math.abs((2+k)*z-y[i]-y[i+2])<1e-12),"harmonic recurrence");
 assert(Math.abs(f(u,v)-f(u,0)-f(0,v)+J*u*v)<1e-12,"flux cross action");
 const B=Array.from({length:3},()=>[rnd()-.5,rnd()-.5,rnd()-.5]);
 const moments=[0,0,0];
 for(const [i,j,k,sg] of p)for(const a of [-1,1])for(const b of [-1,1]){
   const c=sg*a*b,z=a*B[i][0]+b*B[j][1]+c*B[k][2];
   for(let l=0;l<3;l++)moments[l]+=z**(l+1)/24;
 }
 assert(Math.abs(moments[0])<1e-12&&Math.abs(moments[1]-B.reduce((s,r)=>s+dot(r,r),0)/3)<1e-12&&Math.abs(moments[2]-det(B))<1e-12,"proper SO(3) moment");
}
console.log("400 harmonic transport and 1,200 proper rotation tensor checks passed");
