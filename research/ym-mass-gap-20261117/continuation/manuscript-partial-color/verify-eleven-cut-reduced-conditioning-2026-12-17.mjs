// Exact modular spectator-codimension check and the matching triangle guard.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const p=65521,mod=x=>((x%p)+p)%p;
function inv(x){let a=mod(x),n=p-2,y=1;assert(a,"unit");for(;n;n>>=1,a=mod(a*a))if(n&1)y=mod(y*a);return y}
const dot=(x,y,w)=>x.reduce((s,a,i)=>mod(s+mod(a*y[i])*w[i]),0);
function rref(a,w){
 let r=0,piv=[];
 for(let j=0;j<w&&r<a.length;j++){
  let k=r;while(k<a.length&&!a[k][j])k++;if(k===a.length)continue;
  [a[r],a[k]]=[a[k],a[r]];const scale=inv(a[r][j]);
  for(let x=j;x<w;x++)a[r][x]=mod(a[r][x]*scale);
  for(let i=0;i<a.length;i++)if(i!==r){const b=a[i][j];if(b)for(let k=j;k<w;k++)a[i][k]=mod(a[i][k]-b*a[r][k]);}
  piv.push(j);r++;
 }
 return piv;
}
const edges=["Xa","Xb","Xc","Xd","Ya","Yb","Yc","Yd","ab","ac","XY"];
const disj=(a,b)=>!Array.from(a).some(x=>b.includes(x));
assert(edges.filter(x=>disj("ab",x)).join(",")==="Xc,Xd,Yc,Yd,XY","ab incidence");
assert(edges.filter(x=>disj("ac",x)).join(",")==="Xb,Xd,Yb,Yd,XY","ac incidence");
let fibers=0, eigen=0, triangles=0, lowest=Infinity,minN=[];
for(let n=8;n<=40;n++){
 const d=n+1,k=Math.floor(n/8),l=Array.from({length:d},(_,i)=>i*(i+1)),w=l.map((_,i)=>mod((2*i+1)*inv(d*d)));
 const b=[],norm=[];
 for(let i=0;i<d;i++){
  let u=i?b[i-1].map((v,j)=>mod(v*l[j])):l.map(()=>1);
  for(let j=0;j<i;j++){const z=mod(dot(u,b[j],w)*inv(norm[j]));u=u.map((v,jj)=>mod(v-z*b[j][jj]));}
  b.push(u);norm.push(dot(u,u,w));assert(norm.at(-1),"positive-degree modular norm");
 }
 const X=l.map((_,i)=>l.map((_,j)=>mod(w[j]*b.reduce((sum,v,k)=>mod(sum+mod(mod(v[i]*v[j])*l[k])*inv(norm[k])),0))));
 const Z=X.map((row,i)=>row.map((x,j)=>mod((i===j?n*(n+2)-l[i]:0)-x)));
 const restrictions=b.slice(0,2*k+1).map(u=>u.map((v,i)=>mod(v*w[i])));
 for(let j=0;j<=2*k;j++)restrictions.push(l.map((_,i)=>i===j?1:0));
 for(let s=0;s<=k;s++){
  const m=Z.map((row,i)=>row.map((v,j)=>mod(v-(i===j?l[s]:0))));
  const piv=rref(m,d);assert(piv.length===d-1,"third eigenvalue simple");
  const free=l.findIndex((_,i)=>!piv.includes(i)),u=l.map(()=>0);u[free]=1;
  for(let j=0;j<piv.length;j++)u[piv[j]]=mod(-m[j][free]);
  assert(Z.every((row,i)=>row.reduce((a,v,j)=>mod(a+v*u[j]),0)===mod(l[s]*u[i])),"eigenvector");
  restrictions.push(u.map((v,i)=>mod(v*w[i])));eigen++;
 }
 const dim=d-rref(restrictions,d).length;
 assert(dim>=n-5*k-2&&dim>0,"spectator lower bound");
 lowest=Math.min(lowest,dim);if(n%8===0)minN.push([n,dim,n-5*k-2]);fibers++;
 for(let i=0;i<=k;i++)for(let j=0;j<=k;j++)for(let m=0;m<=n;m++){
  if(Math.abs(i-j)<=m&&m<=i+j)assert(m<=2*k,"singlet pair triangle");
  triangles++;
 }
}
console.log(JSON.stringify({fibers,eigen,triangles,lowest,minN}));
