
let checks=0;const ok=(q,m)=>{if(!q)throw Error(m);checks++};
const axes=[0,1,2,3], pairs=axes.flatMap(i=>axes.filter(j=>j>i).map(j=>[i,j]));
const D=(i,j)=>+(i===j);
for(const a of axes){
 const H=(i,j)=>D(i,j)-4*D(i,a)*D(j,a);
 const ff=([i,j],[k,l])=>D(j,l)*H(i,k)-D(j,k)*H(i,l)-D(i,l)*H(j,k)+D(i,k)*H(j,l);
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)
   ok(i===j?Math.abs(ff(pairs[i],pairs[j]))===2:ff(pairs[i],pairs[j])===0,'axis curvature Gram');
 for(let n=0;n<800;n++){
   const w=axes.map(mu=>axes.flatMap(nu=>nu===mu?[]:[-1,1].map(s=>({nu,s,h:(n*(3+mu+nu)+s*13+mu*mu)%29-14}))));
   const L=pairs.map(([i,j])=>w[i].filter(x=>x.nu===j).concat(w[j].filter(x=>x.nu===i)).reduce((s,x)=>s+x.h,0));
   let wave=0,power=0;
   for(let i=0;i<6;i++)for(let j=0;j<6;j++)wave+=L[i]*L[j]*ff(pairs[i],pairs[j])**2;
   for(const coeff of L)power+=coeff**2;
   ok(wave===4*power,'signed complete-plane Wick Gram');
   for(const mu of axes){
      const u=axes.filter(x=>x!==mu).map(nu=>((n+5*nu*nu+17*mu)%19)-9);
      const x=u.flatMap(v=>[-v,v]); const J=n%13-6;
      const original=w[mu].reduce((s,v,i)=>s+v.h*x[i]**2,0);
      const m=x.map(y=>y-J);const sixMean=m.reduce((s,x)=>s+x,0);
      const q=w[mu].reduce((s,v,i)=>s+v.h*(6*m[i]-sixMean)**2,0);
      ok(q===36*original,'common force canceled by P');
   }
 }
}
console.log('PASS '+checks+' exact signed, orientation, curvature kernel and common-force checks');
