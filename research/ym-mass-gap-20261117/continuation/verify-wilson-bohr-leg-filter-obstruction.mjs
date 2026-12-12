// node verify-wilson-bohr-leg-filter-obstruction.mjs
import assert from 'node:assert/strict';
function jacobi(a) {
 const n=a.length, U=a.map((r,i)=>r.map((_,j)=>+(i===j))); a=a.map(r=>r.slice());
 for(let z=0;z<100*n*n;z++){
  let p=0,q=1,m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(a[i][j])>m){m=Math.abs(a[i][j]);p=i;q=j;}
  if(m<1e-12)return {E:a.map((r,i)=>r[i]),U};
  const t=.5*Math.atan2(2*a[p][q],a[q][q]-a[p][p]), c=Math.cos(t),s=Math.sin(t);
  for(let k=0;k<n;k++)if(k!==p&&k!==q){
   const u=a[k][p],v=a[k][q];a[k][p]=a[p][k]=c*u-s*v;a[k][q]=a[q][k]=s*u+c*v;
  }
  const u=a[p][p],v=a[q][q],w=a[p][q];
  a[p][p]=c*c*u+s*s*v-2*c*s*w;a[q][q]=s*s*u+c*c*v+2*c*s*w;a[p][q]=a[q][p]=0;
  for(let k=0;k<n;k++){const u=U[k][p],v=U[k][q];U[k][p]=c*u-s*v;U[k][q]=s*u+c*v;}
 }
 throw Error('Jacobi budget');
}

const T=a=>a[0].map((_,j)=>a.map(r=>r[j]));
const M=(a,b)=>{const t=T(b);return a.map(r=>t.map(c=>r.reduce((s,v,i)=>s+v*c[i],0)))};
const norm=a=>Math.sqrt(a.flat().reduce((s,v)=>s+v*v,0));
const d=(a,b)=>a.map((r,i)=>r.map((x,j)=>x-b[i][j]));
let gaps=0,modular=0,pairs=0;
for(let n=5;n<=80;n++)for(const k of [.25,1,3.5]){
 const e=j=>2*j*(j+2)/k,gap=e(n+1)+e(n-1)-2*e(n);
 assert(Math.abs(gap-4/k)<1e-9);assert(e(n+1)-e(n)>6/k && e(n)-e(n-1)>6/k);gaps++;
}
for(let j=5;j<=25;j++)for(const eps of [0,.0002,.007]){
 const labels=[-1,0,1].flatMap(a=>[-1,0,1].map(b=>[j+a,j+b]));
 const f=labels.map((x,i)=>labels.map((y,n)=>x[0]===y[0]&&Math.abs(x[1]-y[1])===1?.5:0));
 const g=labels.map((x,i)=>labels.map((y,n)=>x[1]===y[1]&&Math.abs(x[0]-y[0])===1?.5:0));
 const e=k=>2*k*(k+2),cut=e(j)*2;
 const H=labels.map((v,i)=>labels.map((w,k)=>(i===k?e(v[0])+e(v[1])-cut:0)+eps*Math.cos(i+k)));
 const {E,U}=jacobi(H),wrap=A=>M(M(T(U),A),U);
 const eta=x=>Math.abs(x)<=5?1:Math.abs(x)<6?(1+Math.cos(Math.PI*(Math.abs(x)-5)))/2:0, feat=A=>A.map((r,i)=>r.map((v,k)=>v*eta(E[i]-E[k])));
 const a=wrap(M(f,g)),p=feat(a),bf=feat(wrap(f)),bg=feat(wrap(g));
 const y=d(p,feat(M(bf,bg)));const frame=y.map((r,i)=>r.map((v,k)=>Math.abs(E[i]-4)<.15&&Math.abs(E[k])<.15?v:0));
 assert(norm(frame)>.3);pairs++;
 for(const u of [-.65,-.4,0,.4,.65]){
   const mp=p.map((r,i)=>r.map((x,k)=>x*Math.exp(u*(E[i]-E[k]))));
   assert(norm(mp)<=Math.exp(6*Math.abs(u))*norm(p)+1e-9);modular++;
 }
}
console.log(JSON.stringify({gaps,modular,pairs}));
