// Verifies exact split with a Gaussian fourth moment fixture and the finite-volume sharp-bin debit.
let n=0;
const assert=(v,msg)=>{if(!v)throw Error(msg);n++};
const eps=1e-10;
const dist=[[-Math.sqrt(3),1/6],[0,2/3],[Math.sqrt(3),1/6]];
const quad=(a,v)=>v.reduce((s,x,i)=>s+x*v.reduce((t,y,j)=>t+y*a[i][j],0),0);
for(let k=1;k<=48;k++){
 const m=[[1,k/7,-.2],[-.3,2,1.1],[k/11,3,-1]];
 const low=m.map(r=>[r[0],0,0]),high=m.map(r=>[0,r[1],r[2]]);
 const expected=a=>2*a.flatMap((row,i)=>row.map((c,j)=>((c+a[j][i])/2)**2)).reduce((a,b)=>a+b,0);
 let V=[0,0,0], cross=0;
 for(const [x,p] of dist)for(const [y,q] of dist)for(const [z,r] of dist){
  const u=[x,y,z],w=p*q*r,o=[m,low,high].map(a=>quad(a,u)-a.reduce((s,v,i)=>s+v[i],0));
  assert(Math.abs(o[0]-o[1]-o[2])<eps,"exact score decomposition"); cross+=w*o[1]*o[2];o.forEach((v,i)=>V[i]+=w*v*v);
 }
 [m,low,high].forEach((a,i)=>assert(Math.abs(V[i]-expected(a))<eps,"exact Gaussian variance"));
 assert(Math.abs(V[0]-V[1]-V[2]-2*cross)<eps,"mixed score accounting");
}
for(const L of [8,16,32,64,128]){
 const N=L**3,d=L**-2,m=d**3.5+d**2/N;
 assert(Math.abs(Math.sqrt(N*N*m)-Math.sqrt(2/L))<eps,"sharp normalized force bound");
 for(const eta of [.1,.01,.001]) assert(Math.abs(Math.sqrt(N*N*m)/(eta*Math.sqrt(2/L))-1/eta)<eps,"inverse-window distinction");
}
console.log(n+" arithmetic checks passed");
