// Exact integer limits, modular power ranks and independent chart identities. Run: node this-file.mjs.
const dim=d=>d<0?0:(d+1)*(d+2)/2;
const hmons=d=>Array.from({length:Math.max(0,d+1)},(_,a)=>Array.from({length:d-a+1},(_,b)=>[a,b])).flat();
const M=[[1,0,-1],[0,1,-1],[1,0,0],[0,1,0],[1,-1,0],[0,0,1]];
const nrm=(x,p)=>((x%p)+p)%p;
let matrices=0,rows=0,chart=0,caps=0,spins=0,rectangles=0,incidence=0;
function assert(ok,label){if(!ok)throw Error(label);}
function inv(x,p){let t=1,r=p-2;while(r){if(r&1)t=t*x%p;x=x*x%p;r>>=1;}return t;}
function upow(L,k,P){
 let a=new Map([["0,0",1]]);
 for(let i=0;i<k;i++){
  let b=new Map();
  for(const [key,v] of a) {
   const [x,y]=key.split(",").map(Number);
   for(let j=0;j<3;j++)if(L[j]){
    const next=[x+(j===0?1:0),y+(j===1?1:0)].join(",");
    b.set(next,nrm((b.get(next)||0)+L[j]*v,P));
   }
  }
  a=b;
 }
 return [...a].map(([xy,v])=>[...xy.split(",").map(Number),v]);
}
function rank(d,group,P){
 const mon=hmons(d),slots=new Map(mon.map((v,i)=>[v.join(","),i])),piv=new Map();
 for(const [L,q] of group){
  const a=upow(L,q,P);
  for(const [u,v] of hmons(d-q)){
   rows++;const w=new Int32Array(mon.length);
   for(const [x,y,val] of a)w[slots.get([u+x,v+y].join(","))]=val;
   for(let j=0;j<w.length;j++)if(w[j]){
    const old=piv.get(j),factor=w[j];
    if(!old){const x=inv(factor,P);for(let k=j;k<w.length;k++)w[k]=w[k]*x%P;piv.set(j,w);break;}
    for(let k=j;k<w.length;k++)w[k]=nrm(w[k]-factor*old[k],P);
   }
  }
 }
 matrices++;return piv.size;
}
const dot=(x,y)=>x.reduce((a,v,i)=>a+v*y[i],0);
const c=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
for(let t=0;t<6;t++){
 let found=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  const line=c(M[i],M[j]);
  if(dot(line,M[t])===0)continue;
  const list=M.map((v,k)=>dot(v,line)===0?k:-1).filter(k=>k>=0);
  if(list.length===3)found++;
 }
 assert(found===6,"two avoiding triple lines counted by each choice of two points");incidence++;
}
for(const P of [1009,65521])for(let p=2;p<=10;p++){
 const k=Math.floor((3*p-2)/2);
 const cut=M.map(L=>[L,p]),five=cut.slice(0,5);
 for(let d=p;d<=k;d++)assert(rank(d,cut,P)===6*dim(d-p),"complete-quadrilateral independent range");
 assert(rank(k+1,cut,P)<6*dim(k+1-p),"collinear triple gives boundary obstruction");
 for(let d=p;d<=Math.min(2*p-2,k+1);d++){
  const base=rank(d,five,P),lo=2*(d-p+1);
  for(const L of new Set([lo,Math.floor((lo+d)/2),d]))
   assert(rank(d,[...five,[M[5],L]],P)===base+dim(d-L),"five-cut quotient with target jet");
 }
}
for(let k=4;k<=96;k+=4){
 const n=8*k, H=5*k/2;let total=0;
 for(let delta=0;delta<H;delta++){
  const s=2*n-2*delta,terms=Array.from({length:k+1},(_,r)=>r+1+Math.min(r,delta)).reduce((u,v)=>u+v,0);
  let b=0;
  for(let j=0;j<=k;j++)for(let l=0;l<=n;l++)if(Math.abs(2*j-2*l)<=s&&s<=2*j+2*l)b++;
  assert(b===terms,"independent triangular count");spins++;total+=6*b;
 }
 assert(total===k*(k+1)*(14*k+13),"exact six pair aggregate");spins++;
}
for(const q of [10,20,30,80,120,1000]){
 const m=20*q,h=q/10,n=32*m,R=2*m+q+2*h,L=19*m+q-h,p=28*m;
 assert(L>=2*(n+R-p+1)&&2*m+3*h<p-L&&2*n-2*R>=44*m+2,"geometric margins");caps+=3;
 for(const delta of [-m,-m+1,0,m-1,m])for(const t of [0,h])for(const j of [0,h]) {
  for(let a=0;a<=q;a+=q/10)for(let b=0;b<=q-a;b+=q/10){
   const u=17*m+q-delta-a,v=8*m+delta-b;
   assert(m-delta+t+j>=0&&m-delta+3*h-t<p-L,"V prefix/hyperplane budget");caps++;
   assert(a+2*h<=R&&b+2*h<7*m-q,"lower rectangle");caps++;
   assert(u>=16*m&&v>=7*m-q&&u-16*m+2*h<=R,"upper rectangle");caps++;
  }
 }
}
for(let a=2;a<=14;a++)for(let b=2;b<=14;b++)for(let c0=2;c0<=14;c0++)if(a!==b&&a!==c0&&b!==c0){
 // x0=infinity,x1=0,x2=1,x3=a,x4=b,x5=c0. U=(a-1)/a,Y=1/c0,V=vN/vD.
 const vN=a*(b-c0),vD=c0*(a-b);
 assert(a*c0*(vN+vD)===b*(a*vD+vN*c0),"exact inverse x4");chart++;
}
// Independently multiply actual U coefficients by (1-U)^g then divide in the finite rectangle.
const P=1009;
for(let R=1;R<=13;R++)for(let v=1;v<=7;v++)for(let g=1;g<=12;g++){
 const a=Array.from({length:R+1},(_,i)=>(i*i+17*i*v+g)%P);
 let b=a.slice();
 for(let j=0;j<g;j++)for(let i=R;i>=1;i--)b[i]=nrm(b[i]-b[i-1],P);
 for(let j=0;j<g;j++)for(let i=1;i<=R;i++)b[i]=nrm(b[i]+b[i-1],P);
 assert(b.every((x,i)=>x===a[i]),"unit inversion preserves all retained coordinates");rectangles++;
}
console.log(JSON.stringify({matrices,rows,chart,caps,spins,rectangles,incidence}));
