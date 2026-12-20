let count=0;
const ck=(v,m)=>{if(!v)throw Error(m);count++};
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0n);
const add=(u,v)=>u.map((x,i)=>x+v[i]),sub=(u,v)=>u.map((x,i)=>x-v[i]);
const Q=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
for(let seed=1n;seed<=321n;seed++){
 const f=Array.from({length:7},(_,i)=>i===0?1n:((seed*BigInt(i+1))%7n)-3n);
 const d=Array.from({length:7},(_,i)=>i===0?0n:((seed*BigInt(i+5))%13n)-6n);
 const p=f.map((_,i)=>1n+(seed+BigInt(i))%6n);
 const w=(a,b)=>a.reduce((s,x,i)=>s+p[i]*x*b[i],0n);
 const A=w(f,f),B=w(f,d),D=w(d,d),gram=A*D-B*B;
 let pairs=0n,empty=0n;for(let i=0;i<f.length;i++)for(let j=i+1;j<f.length;j++){
  const c=p[i]*p[j]*(f[i]*d[j]-f[j]*d[i])**2n;pairs+=c;if(i===0)empty+=c;
 }
 ck(gram===pairs,"two-copy exact norm");
 ck(gram>=empty&&empty===p[0]*w(d,d),"empty anchor");
 for(const t of [-5n,-1n,1n,4n]){
  const y=f.map((x,i)=>x+t*d[i]);ck(A*w(y,y)-w(f,y)**2n===t*t*gram,"quadratic relative Gram numerator");
 }
}
const qs=[[3n,4n,0n,0n],[3n,0n,4n,0n],[3n,0n,0n,4n],[5n,0n,0n,0n]];
function audit(ds){
 let scalar=true,grams=true;
 for(let i=0;i<qs.length;i++){
  ck(dot(qs[i],ds[i])===0n,"tangent to quaternion sphere");
  scalar&&=ds[i][0]===0n;
  for(let j=0;j<qs.length;j++){
   const g=dot(qs[i].slice(1),ds[j].slice(1))+dot(qs[j].slice(1),ds[i].slice(1));
   const scal=ds[i][0]*qs[j][0]+qs[i][0]*ds[j][0];
   const tr=add(Q(ds[i],qs[j]),Q(qs[i],ds[j]))[0];
   ck(tr===scal-g,"word derivative recovers Gram derivative");
   grams&&=g===0n;
  }
 }
 return scalar&&grams;
}
for(let i=-5n;i<=5n;i++)for(let j=-5n;j<=5n;j++)for(let k=-5n;k<=5n;k++){
 const a=[0n,i,j,k], ds=qs.map(q=>sub(Q(a,q),Q(q,a)));ck(audit(ds),"common root conjugation null");
 if(i===0n&&j===0n&&k===0n)continue;
 const loc=qs.map((q,t)=>t===3?Q(q,a):[0n,0n,0n,0n]);ck(!audit(loc),"independent fourth-link motion detected");
}
const angle=qs.map((q,t)=>t===0?Q(q,[0n,1n,0n,0n]):[0n,0n,0n,0n]);ck(!audit(angle),"curved individual angle not gauge");
ck(2n*qs[0][0]*angle[0][0]===-24n,"squared trace derivative numerator /25");
console.log(count+" exact checks");
