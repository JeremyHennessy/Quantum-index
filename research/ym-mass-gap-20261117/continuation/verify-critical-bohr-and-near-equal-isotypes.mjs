// Exact SU(2) interval variation and independent small-volume XX occupation checks.
const iv=(a,b)=>Array.from({length:Math.min(a,b)+1},(_,i)=>Math.abs(a-b)+2*i);
function four(a,b,c,d,k){let n=0;for(const u of iv(a,b))for(const v of iv(c,d))if(Math.abs(u-v)<=k&&k<=u+v&&((u+v-k)&1)===0)n++;return n;}
let dif=0, alt=0;
for(let z=0;z<1600;z++){
 const a=1+z%29,b=1+(z*17+4)%31,c=1+(z*z+7*z+3)%23,d=1+(z*19+11)%37;
 let prev=0,V=0,S=0,i=0;
 for(let k=(a+b+c+d)%2;k<=a+b+c+d;k+=2,i++){
  const x=four(a,b,c,d,k);
  if(i>0){const diff=Math.abs(x-prev);if(diff>2*(Math.min(a,b)+1))throw Error("slope");V+=diff;dif++;}
  S+=(i%2?-x:x);if(Math.abs(S)>x+V)throw Error("alternating");alt++;prev=x;
 }
}
let num=0;
for(let L=2;L<=6;L++)for(const P of [0.25,1,3]){
 const e=Array.from({length:L},(_,j)=>4-2*Math.cos(Math.PI*(j+1)/(L+1)));
 const w=Array.from({length:L},(_,j)=>2/(L+1)*Math.sin(Math.PI*(j+1)/(L+1))**2);
 const N=1<<(2*L);
 const E=Array.from({length:N},(_,m)=>{let sum=0;for(let i=0;i<2*L;i++)if(m&(1<<i))sum+=e[i%L];return sum;});
 const Z=E.reduce((s,v)=>s+Math.exp(-P*v),0), v=x=>1/(2*Math.cosh(P*x/2));
 for(let j=0;j<L;j++)for(let k=0;k<L;k++){
  const a=1<<j,b=1<<(L+k),d=e[j]-e[k];let sum=0;
  for(let m=0;m<N;m++)if(!(m&a)&&(m&b)){const n=m^a^b;
   const gap=E[n]-E[m]; if(Math.abs(gap-d)>1e-12)throw Error("transition");
   sum+=Math.exp(-P*(E[n]+E[m])/2)*w[j]*w[k]*gap**6/Z;
  }
  const exact=w[j]*w[k]*v(e[j])*v(e[k])*d**6;
  if(Math.abs(sum-exact)>2e-11*(1+Math.abs(exact)))throw Error("XX normalized band");
  num++;
 }
}
console.log(JSON.stringify({dif,alt,num}));
