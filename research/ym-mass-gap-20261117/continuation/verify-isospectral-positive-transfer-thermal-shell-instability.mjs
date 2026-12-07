let n=0;const ok=(x,label)=>{if(!x)throw Error(label);n++};
const dot=(a,b)=>a.reduce((s,y,i)=>s+y*b[i],0), F=a=>[0,a[1],a[2],-2*a[3]];
const add=(a,b,c,s)=>a.map((x,i)=>c*x+s*b[i]);
for(const h of [32,48,64,128,256,1024,4096]){
 const e=h**(-4), u=[Math.sqrt(1-3*e*e),e,e,e], v=[0,1/Math.SQRT2,-1/Math.SQRT2,0], w=[0,1/Math.sqrt(6),1/Math.sqrt(6),-2/Math.sqrt(6)];
 const vb=[1,1-.25/h,1-1/h,1-2/h], energies=vb.map(x=>-Math.log(x));
 const pairs=[];
 for(let j=1;j<4;j++)for(let i=0;i<j;i++)if((energies[j]-energies[i])*h>=.9&&(energies[j]-energies[i])*h<=1.1)pairs.push([i,j]);
 ok(JSON.stringify(pairs)==='[[0,2],[2,3]]','gap');
 for(const s of [0,h**(-4),h**(-2),1/48,1/24,-1/24]){
  const c=Math.sqrt(1-s*s), p=add(v,w,c,s), q=add(w,v,c,-s), b=vb[1], a=vb[2], d=vb[3];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)ok((i===j?b:0)+(1-b)*u[i]*u[j]+(a-b)*p[i]*p[j]+(d-b)*q[i]*q[j]>0,'positive entry');
  const m=dot(p,F(q));ok(Math.abs(m+2*s*c)<1e-14,'cross');
  ok(Math.abs(dot(F(u),F(u))-6*h**(-8))<1e-14*h**(-8),'vacuum');
  for(const T of [.5,1,2,5]){
   const N=Math.round(T*h),Z=vb.reduce((k,x)=>k+x**N,0), x=(dot(u,F(p))**2+a**N*m*m)/Z;
   const ref=s*s*(6*e*e+4*a**N*c*c)/Z;
   ok(Math.abs(x-ref)<1e-14*Math.abs(s)+1e-28,'thermal roundoff envelope');
  }
 }
}
console.log(n+' checks');
