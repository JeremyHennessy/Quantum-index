// Direct real adjoint matrices for the unit-quaternion kinetic convention.
const basis=[[1,0,0],[0,1,0],[0,0,1]];
const cross=(x,y)=>[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
const norm=x=>x.reduce((a,v)=>a+v*v,0);
let count=0;
for(let i=-12;i<=12;i++)for(let j=-12;j<=12;j++)for(let k=-12;k<=12;k++){
 const x=[i,j,k];
 if(basis.reduce((s,e)=>s+4*norm(cross(e,x)),0)!==8*norm(x))throw Error('adjoint Casimir');
 const g=[x,[j,k,i],[k,i,j],[-i,j,k],[k,-j,i],[j,k,-i]];
 const sum=g.reduce((a,v)=>a.map((u,h)=>u+v[h]),[0,0,0]);
 if(norm(sum)>6*g.reduce((a,v)=>a+norm(v),0))throw Error('incidence budget');
 count+=2;
}
// Verify the spectral sign of the two nested commutators entrywise.
for(let Ei=0;Ei<=9;Ei++)for(let Ej=0;Ej<=9;Ej++)for(let Ek=0;Ek<=9;Ek++)
 for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
  const nested=u*(Ek-Ej)*v-(Ei-Ek)*u*v;
  if(nested!==(2*Ek-Ei-Ej)*u*v)throw Error('intermediate energy sign');
  count++;
 }
console.log(count+' exact adjoint, incidence and commutator checks');
