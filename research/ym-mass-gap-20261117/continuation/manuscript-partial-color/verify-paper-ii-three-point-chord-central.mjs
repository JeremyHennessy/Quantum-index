// Phase II: exact coefficients, three-point central scalar, original rank optional.
const A=(x,m)=>{if(!x)throw Error(m)};
const N=160,F=[1n];
for(let i=1;i<=N;i++)F.push(F.at(-1)*BigInt(i));
const B=(n,j)=>j<0||j>n?0n:F[n]/(F[j]*F[n-j]);
function cg(r,J,i){
 const k=r-J;let v=0n;
 for(let l=0;l<=i;l++)v+=(l%2?-1n:1n)*B(k,l)*B(J,i-l)**2n;
 return v;
}
function central(r){
 let v=0n;
 for(let j=0;j<=r;j++)v+=(j%2?-1n:1n)*B(r,j)**2n*F[r+j]*F[2*r-j];
 return v;
}
let weights=0,center=0;
for(let r=2;r<=47;r++){
 for(let J=0;J<=r;J++){
  const u=J*(J+1);
  A(cg(r,J,1)===BigInt(u-r),"first exact lowered coefficient");
  A(4n*cg(r,J,2)===BigInt(u*u-(4*r-2)*u+2*r*(r-1)),"second exact lowered coefficient");
  if(r%4===2&&r>=6)A(cg(r,J,2)!==0n,"non-square discriminant control");
  weights+=2;
 }
 const a=central(r);
 if(r%2)A(a===0n,"odd specialized central null");
 else{
  const t=r/2;
  // Dyson's three-variable constant term gives an independent exact value.
  const expected=(t%2?-1n:1n)*F[r]**3n*F[3*t]/F[t]**3n;
  A(a===expected,"independent positive-torus/Dyson evaluation");
 }
 center++;
}
const P=65521,M=x=>((x%P)+P)%P;
const pow=(x,n)=>{let y=1;for(;n;n>>=1,x=M(x*x))if(n&1)y=M(y*x);return y};
const bin=(n,j)=>Number(B(n,j)%BigInt(P));
function vals(r,i,z,w){
 return Array.from({length:r+1},(_,k)=>{
  let v=0;for(let q=Math.max(0,k-i);q<=Math.min(k,r-i);q++)
    v=M(v+M(bin(r-i,q)*pow(z,q))*M(bin(i,k-q)*pow(w,k-q)));
  return v;
 });
}
function span(r,i){
 const width=(r+1)**2,pivs=[];let rank=0;
 for(let z=0;z<=r;z++)for(let w=0;w<=r;w++){
  const x=vals(r,i,z,w),y=vals(r,r-i,z,w),v=x.flatMap(xx=>y.map(yy=>M(xx*yy)));
  for(let k=0;k<width;k++)if(v[k]){
   if(pivs[k]){
    const a=v[k],p=pivs[k];
    for(let j=k;j<width;j++)v[j]=M(v[j]-a*p[j]);
   }else{
    const d=pow(v[k],P-2);for(let j=k;j<width;j++)v[j]=M(v[j]*d);
    pivs[k]=v;rank++;break;
   }
  }
 }
 return rank;
}
const direct=[];
for(const [r,i] of [[4,1],[5,1],[6,1],[6,2],[8,1],[10,2],[12,1],[14,2]]){
 const dim=Array.from({length:r+1},(_,j)=>j).filter(J=>cg(r,J,i)!==0n).reduce((s,J)=>s+2*J+1,0);
 const rank=span(r,i);A(rank===dim,"literal polynomial image disagrees with irreducible span");direct.push({r,i,rank,ambient:(r+1)**2});
}

const fall=(x,k)=>k<0||k>x?0:Number(F[x]/F[x-k]%BigInt(P));
const insertionRank=(columns)=>{
 const p=[];let rank=0;
 for(const col of columns){const v=col.slice();for(let i=0;i<v.length;i++)if(v[i]){
  if(p[i]){const a=v[i],d=p[i];for(let x=i;x<v.length;x++)v[x]=M(v[x]-a*d[x]);}
  else{const a=pow(v[i],P-2);for(let x=i;x<v.length;x++)v[x]=M(v[x]*a);p[i]=v;rank++;break;}
 }}
 return rank;
};
const shifted=[];
for(let j=1;j<=4;j++){
 const n=33*j-1, r=2*j-1,q=10*j;
 const columns=[];
 for(let k=0;k<=q;k++){
  const column=Array((r+1)*9*j).fill(0);
  for(let t=0;t<=r;t++)for(let c=0;c<=j;c++){
   // P=[aY]^(18j)[cY]^(2j)[dY]^j, a=e0,c=e1,d=(1,1).
   const x=2*j+k+t+c,y=n-x;
   const a0=M((c%2?-1:1)*bin(j,c)*fall(x,9*j));
   const a1=M(a0*fall(y,12*j));
   if(!a1)continue;
   for(let ell=0;ell<=3*j;ell++){
    const zz=x-9*j-ell;if(zz<0||zz>=9*j)continue;
    const val=M(M(M(a1*bin(3*j,ell))*fall(x-9*j,ell))*fall(y-12*j,3*j-ell));
    column[t*9*j+zz]=M(column[t*9*j+zz]+val);
   }
  }
  A(column.every(x=>x===0)===(k<=4*j),"exact null monomials on the saturated shifted family");columns.push(column);
 }
 const z=insertionRank(columns);A(z===6*j,"exact shifted residue rank");
 shifted.push({j,rank:z,kernel:q+1-z});
}
console.log(JSON.stringify({weights,centralScalars:center,direct,shifted}));

if(typeof process!=="undefined"&&process.argv.includes("--physical")){
 const [fs,path]=await Promise.all([import("node:fs"),import("node:path")]);
 const text=fs.readFileSync(path.join(path.dirname(process.argv[1]),"verify-unequal-leaf-chord-merged-pole-referee.mjs"),"utf8");
 const boundary=text.indexOf("const fixtures=[");A(boundary>0,"missing original tableau driver");
 new Function("console",text.slice(0,boundary)+"\nconst Rs=[[4,1],[6,2]], dims=[805,2254];\nfor(let j=0;j<Rs.length;j++){\n const [r,u]=Rs[j],n=3*r,d=n+1-u,h=2*r+1;\n const t={r,u,deg:[n,n,d,d,h,h],x:[r-u,u,r,r],y:[u,r-u,r,r],chord:d,center:n};\n const pred=theoretical(t),lim=pred.upper[2]+10;\n const a=numeric(t,lim,447119+j),b=numeric(t,lim,618671+j);\n A(a.every((x,i)=>x===b[i]&&x===pred.upper[i]),\"original exact rank mismatch\");\n A(a[1]-a[0]===2*r&&a[2]-a[1]===2*r+1&&pred.overlap===2,\"closed increment mismatch\");\n console.log(JSON.stringify({r,u,rank:a,ambient:dims[j],overlap:pred.overlap,chord:pred.chord,centerChord:pred.centerChord}));\n}")(console);
}
