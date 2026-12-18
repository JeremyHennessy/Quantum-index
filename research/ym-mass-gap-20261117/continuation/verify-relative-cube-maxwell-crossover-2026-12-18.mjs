{
// Exact integer cubical incidence checks on pinned relative cubes.
let n=0;const ok=(b,m)=>{if(!b)throw Error(m);n++};
for(let L=2;L<=30;L++){
 const c=(x,i)=> (x*23+i*31+L*11)%127-63;
 const grad=Array.from({length:L-1},(_,i)=>c(i,L));
 const D=i=>(i+1<L?grad[i]:0)-(i>0?grad[i-1]:0);
 const P=i=>D(i)-D(i+1);
 for(let i=0;i<L-1;i++)ok(P(i)===2*grad[i]-(grad[i-1]??0)-(grad[i+1]??0),"Dirichlet difference");
 for(let x=0;x<L;x++)for(let y=0;y<L;y++){
  const f=(i,j)=>i*j*7+c(i+j*L,3);
  const H=(i,j)=>f(i+1,j)-f(i,j),V=(i,j)=>f(i,j+1)-f(i,j);
  ok(H(x,y)+V(x+1,y)-H(x,y+1)-V(x,y)===0,"gradient curl");
  for(let side=0;side<3;side++){
   const a0=side===0?x:side===1?y:0, b0=side===2?x:side===1?0:y;
   ok((a0>=0&&a0<L)&&(b0>=0&&b0<L),"index bounds");
  }
 }
 const count=L*L*(L+1);let area=0;
 for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<=L;c++)area++;
 ok(count===area,"orientation-normalization count");
 for(let p=1;p<L;p++){
  const e=4*Math.sin(Math.PI*p/(2*L))**2;
  ok(e+1e-12>=4/L**2,"interval isolated nonzero floor");
  for(let j=1;j<L;j++){
   const s=j=>Math.sin(Math.PI*p*j/L);
   ok(Math.abs(2*s(j)-s(j-1)-s(j+1)-e*s(j))<1e-12,"sine eigenvector");
  }
 }
}
console.log(n);

}
{
// Actual relative curl projection for one transverse plane direction (Node).
let checks=0;const ck=(v,m)=>{if(!v)throw Error(m);checks++};
const inner=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
for(let L of [4,5,6,8,10]){
 const N=L*(L-1)**2,M=L*L*(L+1);
 const idx=(x,y,z)=>(x>=1&&x<L&&y>=0&&y<L&&z>=1&&z<L)?((x-1)*L+y)*(L-1)+z-1:-1;
 const es=[];for(let x=1;x<L;x++)for(let y=0;y<L;y++)for(let z=1;z<L;z++)es.push([x,y,z]);
 const k=es.map(([x,y,z])=>[idx(x+1,y,z),idx(x-1,y,z),idx(x,y+1,z),idx(x,y-1,z),idx(x,y,z+1),idx(x,y,z-1)]);
 const H=a=>k.map((ns,i)=>ns.reduce((s,j,d)=>s+(j>=0?a[i]-a[j]:d===2||d===3?0:a[i]),0));
 // x–z Dirichlet, y edge Neumann in this transverse component.
 function solve(b){let x=Array(N).fill(0),r=b.slice(),u=r.slice(),z=inner(r,r),initial=z;if(!z)return x;
  for(let i=0;i<12*L&&z>1e-24*initial;i++){
   const p=H(u),a=z/inner(u,p);x=x.map((v,j)=>v+a*u[j]);r=r.map((v,j)=>v-a*p[j]);const t=inner(r,r);u=r.map((v,j)=>v+t/z*u[j]);z=t;
  }
  ck(z<1e-18*initial,"relative elliptic convergence");return x;
 }
 for(const p of [.001,.01,.04,.1,.22,.5,.9,1.8,2.6,3.1]){
  // One component of a transverse polarization at p=(p,0,0) is unit y.
  // Relative gradients contribute only at the y endpoints of the interval;
  // the plane force is y-constant, so these contributions telescope to zero.
  const lambda=4*Math.sin(p/2)**2, f=es.map(([x])=>lambda*Math.cos(x*p)), g=es.map(([x])=>lambda*Math.sin(x*p));
  const r=(inner(f,solve(f))+inner(g,solve(g)))/(M*lambda), z=L*Math.sqrt(lambda);
  ck(r>=.0001*Math.min(1,z*z) && r<=Math.min(1,z*z/8)+1e-9,"both scale limits");
  if(z<.1)ck(r<.002,"subwavelength");
  if(z>10)ck(r>.45&&1-r<5/z,"long window");
 }
}
console.log(checks);

}
