// Analytic proof handles the entire theta graph; this truncated fixture does not.
import assert from 'node:assert/strict';
function I(n,b) { let t=1;for(let j=1;j<=n;j++)t*=b/(2*j);let s=t;for(let j=1;j<=22;j++){t*=b*b/(4*j*(n+j));s+=t;}return s; }
function inner(b,n) {
 const out=Array.from({length:7},()=>Array(7).fill(0));
 for(let i=1;i<=n;i++) for(let j=1;j<=n;j++) {
  const x=Math.cos(Math.PI*i/(n+1)),y=Math.cos(Math.PI*j/(n+1));
  const m=2*x*y,d=2*Math.sqrt((1-x*x)*(1-y*y)),a=2*x,c=2*y;
  const w=4*(1-x*x)*(1-y*y)*Math.exp(b*(x+y))/(n+1)**2;
  // The relative axis cosine is uniform [-1,1]; two-point Gauss integrates the product exactly.
  for(const u of [-1/Math.sqrt(3),1/Math.sqrt(3)]) {
   const h=m+d*u,v=[1,a,c,h,(2*a*c-h)/Math.sqrt(3),a*a-1,c*c-1];
   for(let p=0;p<7;p++)for(let q=0;q<7;q++)out[p][q]+=w*v[p]*v[q]/2;
  }
 }
 return out;
}
function dot(x,y){return x.reduce((s,a,i)=>s+a*y[i],0);}
function mv(M,x){return M.map(m=>dot(m,x));}
function solve(A,x){A=A.map((m,i)=>[...m,x[i]]);for(let i=0;i<x.length;i++){
 let p=i;for(let j=i+1;j<x.length;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;
 [A[p],A[i]]=[A[i],A[p]];let d=A[i][i];A[i]=A[i].map(a=>a/d);
 for(let j=0;j<x.length;j++)if(j!==i){d=A[j][i];A[j]=A[j].map((a,k)=>a-d*A[i][k]);}
 }return A.map(a=>a.at(-1));}
const e=i=>Array.from({length:7},(_,j)=>+(i===j));
const sym=(i,j,s=1)=>e(i).map((a,k)=>(a+s*e(j)[k])/Math.sqrt(2));
function parity(T,s,k) {
 const w=s===1?[sym(1,2),e(0),e(3),e(4),sym(5,6)]:[sym(1,2,-1),sym(5,6,-1)];
 const M=w.map(a=>w.map(b=>dot(a,mv(T,b))));
 const c=M[0].slice(1),F=M.slice(1).map(r=>r.slice(1));
 function tail(z){return solve(F.map((r,i)=>r.map((a,j)=>+(i===j)*z-a)),c);}
 let z=k;for(let j=0;j<16;j++)z=M[0][0]+dot(c,tail(z));
 const v=[1,...tail(z)], norm=Math.sqrt(dot(v,v));return [z,e(0).map((_,i)=>v.reduce((p,a,j)=>p+a*w[j][i],0)/norm)];
}
const z=inner(0,24);
for(let i=0;i<7;i++)for(let j=0;j<7;j++)assert.ok(Math.abs(z[i][j]-+(i===j))<1e-13);
assert.ok(Math.abs(inner(0,24)[4][3])<1e-13);
const rows=[];
for(const b of [.24,.18,.12,.09,.06,.045,.033,.025]) {
 const E=inner(b,36),E2=inner(b,51);
 for(let i=0;i<7;i++)for(let j=0;j<7;j++)assert.ok(Math.abs(E[i][j]-E2[i][j])<1e-13);
 assert.ok(Math.abs(E[1][2]-E[1][0]*E[0][2]/E[0][0])<2e-15);
 assert.ok(Math.abs(E[3][1]/b-.25)<.006);
 const r=I(2,b)/I(1,b), s=I(3,b)/I(1,b), k=r**4;
 const d=[1,k,k,r**6,r**6*s,s**4,s**4],T=E.map((v,i)=>v.map((x,j)=>x*Math.sqrt(d[i]*d[j])));
 const [zp,up]=parity(T,1,k),[zm,um]=parity(T,-1,k);
 const ratio=Math.log1p((zp-zm)/zm)/b**4;
 const d1=b/2*(I(1,b)+I(3,b))/I(2,b)-b/2*(I(0,b)+I(2,b))/I(1,b);
 const d2=b/2*(I(2,b)+I(4,b))/I(3,b)-b/2*(I(0,b)+I(2,b))/I(1,b);
 const mark=dot(up,um.map((x,i)=>x*[0,d1,-d1,0,0,d2,-d2][i]));
 assert.ok(Math.abs(ratio-1/128)<.001);
 assert.ok(Math.abs(mark-1)<.015);
 rows.push({beta:b,soft_frequency_over_beta4:ratio,kinetic_source:mark});
}
console.log(JSON.stringify({scope:'7-mode corroboration, not full transfer proof',rows},null,2));
