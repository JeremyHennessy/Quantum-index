import assert from 'node:assert/strict';
let orbit=0,checks=0;
const pairs=[];
for(let patch=0;patch<2;patch++)for(let nu=1;nu<4;nu++)for(let side=0;side<2;side++)pairs.push({nu,side,patch});
for(const N of [8,10,12]){
 const size=N**4, r=N/2, M=12, K=new Float64Array(M*M);
 for(let x=0;x<size;x++){
  const k=[0,1,2,3].map(d=>2*Math.PI*(Math.floor(x/N**d)%N)/N);
  const X=k.map(Math.cos),Y=k.map(Math.sin),D=X.map((c,i)=>[c-1,Y[i]]);
  const den=X.reduce((s,c)=>s+2*(1-c),0);if(den===0)continue;
  for(let i=0;i<M;i++)for(let j=i;j<M;j++){
   const a=pairs[i],b=pairs[j],u=D[a.nu],v=D[b.nu];
   const R=u[0]*v[0]+u[1]*v[1]+(a.nu===b.nu?2*(1-X[0]):0),I=u[1]*v[0]-u[0]*v[1];
   const theta=(a.patch-b.patch)*r*k[3]-a.side*k[a.nu]+b.side*k[b.nu];
   K[i*M+j]+=(R*Math.cos(theta)-I*Math.sin(theta))/(den*size);
  }
 }
 for(let i=0;i<M;i++)for(let j=0;j<i;j++)K[i*M+j]=K[j*M+i];
 const L=Array.from({length:2},(_,patch)=>Array.from({length:M},(_,i)=>pairs.reduce((sum,p,j)=>sum+(p.patch===patch?(p.side?-1:1)*K[i*M+j]:0),0)));
 for(let a=0;a<2;a++)for(let i=0;i<M;i++){
  assert(Math.abs(L[a][i]-(a===pairs[i].patch?(pairs[i].side?-1:1):0))<3e-12);checks++;
 }
 for(let a=0;a<6;a++)for(let j=6;j<12;j++){
  const v=K[a*M+j]-(pairs[a].side?-1:1)*L[0][j]/6-(pairs[j].side?-1:1)*L[1][a]/6;
  assert(Math.abs(v-K[a*M+j])<2e-12);orbit++;
 }
}
const N=180,s=Array.from({length:N},(_,i)=>2*(1-Math.cos(2*Math.PI*(i+.5)/N)));
const radii=[4,8,12,18], sums=radii.map(()=>0);
for(const a of s)for(const b of s)for(const c of s){
 const u=a+b+c,H=Math.sqrt(u*(u+4)),rho=2/(2+u+H),w=(a+b)/H;
 for(let i=0;i<radii.length;i++)sums[i]+=w*rho**radii[i];
}
const axis=sums.map((v,i)=>v*radii[i]**4/N**3),target=1/Math.PI**2;
assert(Math.abs(axis.at(-1)/target-1)<.02);
assert(axis.every((v,i)=>!i||Math.abs(v-target)<Math.abs(axis[i-1]-target)));
console.log(JSON.stringify({checks,orbit,axis,target}));
