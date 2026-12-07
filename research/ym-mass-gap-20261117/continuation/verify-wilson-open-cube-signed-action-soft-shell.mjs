let n=0;const ok=x=>{if(!x)throw Error('check');n++};
const vectors=[1,2,3,4,5,6];
for(const x of vectors)for(const y of vectors)for(const z of vectors){
 const a=[x,y,z], d=x*x+y*y+z*z;
 const wedge=[[-y,x,0],[-z,0,x],[0,-z,y]];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)
   ok(wedge.reduce((s,r)=>s+r[i]*r[j],0)===(i===j?d:0)-a[i]*a[j]);
}
for(const h of [8,16,32,64]){
 let s=0;
 for(let i=0;i<=h;i++)for(let j=0;j<=h;j++)for(let k=0;k<=h;k++){
   if((i>0)+(j>0)+(k>0)<2)continue;
   const q=[i,j,k].reduce((t,v)=>t+4*Math.sin(Math.PI*v/(2*(h+1)))**2,0);
   const e=Math.acosh(1+q/2);
   ok(e*h>.55*Math.hypot(i,j,k));
   s+=h*e*(Math.exp(-h*e/2)+Math.exp(-h*e))/(1-Math.exp(-3*h*e));
 }
 ok(s<100);
}
for(const e of [.000001,.01,.1,.5,1,2,2.7]){
 ok(-Math.expm1(-e)<=e && Math.expm1(e)<=6*e);
 for(const h of [8,16,32,64]){
   const N=3*h,t=h/2,w=e/h;
   const K=Math.exp(-t*w)*(-Math.expm1(-t*w))*(-Math.expm1(-(N-2-3*t)*w));
   ok(K>.02*e*e);
 }
}
console.log(n+' checks');
