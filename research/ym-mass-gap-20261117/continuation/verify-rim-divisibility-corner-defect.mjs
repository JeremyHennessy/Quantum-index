const ok=(x,m)=>{if(!x)throw Error(m)};
const p=1009;
const inv=new Int32Array(p);inv[1]=1;for(let i=2;i<p;i++)inv[i]=(p-Math.floor(p/i)*inv[p%i]%p)%p;
function rank(rows,n){
 const piv=Array(n).fill(null);
 for(let row of rows){
  row=row.slice();
  for(let i=0;i<n;i++)if(row[i]){
   const v=row[i];
   if(!piv[i]){const f=inv[v];for(let j=i;j<n;j++)row[j]=row[j]*f%p;piv[i]=row;break;}
   for(let j=i;j<n;j++)row[j]=(row[j]-v*piv[i][j]%p+p)%p;
  }
 }
 return piv.filter(Boolean).length;
}
const zero=n=>Array(n).fill(0);
function binary(b,l,which){
 const n=b+l+1, out=[];let r=[1];
 for(let i=0;i<b;i++){const q=zero(r.length+1);r.forEach((c,j)=>{q[j]=(q[j]+c)%p;q[j+1]=(q[j+1]+c)%p});r=q;}
 for(let i=0;i<=l;i++){
  const z=zero(n);if(which===0)z[b+i]=1;else if(which===1)z[i]=1;else r.forEach((c,j)=>z[i+j]=c);out.push(z);
 }
 return out;
}
function mask(b,l,h){
 const d=Math.max(0,2*l-b+2);let total=0,prior=0;
 for(let i=0;i<=l;i++)for(let j=0;j<=l;j++)if(i+j>=l){
  total+=Number(i<d&&(j<d||j>=h)||i>=h&&j<d); prior+=Number(i<d||j<d);
 }
 return {total,prior};
}
let matrixChecks=0;
for(let b=3;b<=9;b++)for(let l=1;l<b-1;l++){
 const n=b+l+1,A=binary(b,l,0),U=[...binary(b,l,1),...binary(b,l,2)];
 const d=Math.max(0,2*l-b+2), tensor=(f,g)=>f.flatMap(a=>g.map(c=>a*c%p));
 for(let h=d;h<=l+1;h++){
  const H=A.slice(h),rim=[],corner=[];
  for(const a of U)for(const q of U)rim.push(tensor(a,q));
  for(const a of H)for(const q of U)rim.push(tensor(a,q),tensor(q,a));
  for(let i=0;i<=l;i++)for(let j=0;j<=l;j++)if(i+j>=l)corner.push(tensor(A[i],A[j]));
  const result=rank(rim,n*n)+corner.length-rank([...rim,...corner],n*n);
  ok(result===mask(b,l,h).total,'direct quotient residual '+[b,l,h,result]);matrixChecks++;
 }
}
let grades=0,strict=0;
for(let L=2;L<=42;L++)for(let l=3*L;l<=4*L;l++){
 const r=mask(6*L,l,l-L);ok(r.total<=r.prior,'old quotient dominated');strict+=Number(r.total<r.prior);grades++;
}
const lattice=L=>{
 let s=0;
 for(let l=3*L;l<=4*L;l++){
  const d=Math.max(0,2*l-6*L+2),h=l-L;
  for(let i=0;i<d;i++){
   s+=Math.max(0,d-Math.max(0,l-i));
   s+=2*Math.max(0,l-Math.max(h,l-i)+1);
  }
 }
 return s;
};
const L=4096, scaled=lattice(L)/L**3;
ok(Math.abs(scaled-7/6)<.003,'cubic asymptotic arithmetic');
console.log(JSON.stringify({matrixChecks,grades,strict,scaled}));
