
let checks=0;const ok=(x,m)=>{if(!x)throw Error(m);checks++};
for(const beta of [2,3,5,10,30,100,300,1024]){
 const d=16*beta+513,t=new Float64Array(d+2);
 for(let k=d;k>=1;k--)t[k]=1/(2*(k+1)/beta+t[k+1]);
 let loss=0;
 for(let n=1;n<=512;n++){
  loss-=Math.log(t[n]);const f=beta*(t[n+1]-t[1])+n;
  ok(f>=-1e-11&&f<=52*loss,'all-label elasticity');
  ok(loss>=Math.min(n,n*n/beta)/(4*Math.SQRT2)-1e-12,'loss lower');
 }
}
// Closed form for the two blocks of the stochastic-kernel comparator.
const L=(15+Math.sqrt(97))/32;
const z=8*(L-.75),norm=Math.hypot(1,z),v=[1/norm,z/norm],mv=[v[0],v[1]/2];
const dB=Math.log(2)*(mv[0]-mv[1])**2/4;
ok(Math.abs(.75*v[0]+.125*v[1]-L*v[0])<1e-14,'eigenvector');
ok(Math.abs(.125*v[0]+.1875*v[1]-L*v[1])<1e-14,'eigenvector');
ok(dB/L>0.15,'positive limiting compressed variation');
function jacobi(A){let a=A.map(r=>r.slice());for(let it=0;it<120;it++){
 let p=0,q=1,m=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(Math.abs(a[i][j])>m){p=i;q=j;m=Math.abs(a[i][j]);}
 if(m<1e-16)break;const h=.5*Math.atan2(2*a[p][q],a[q][q]-a[p][p]),c=Math.cos(h),s=Math.sin(h);
 const pp=a[p][p],qq=a[q][q],pq=a[p][q];
 for(let i=0;i<4;i++)if(i!==p&&i!==q){const x=a[i][p],y=a[i][q];a[i][p]=a[p][i]=c*x-s*y;a[i][q]=a[q][i]=s*x+c*y;}
 a[p][p]=c*c*pp-2*s*c*pq+s*s*qq;a[q][q]=s*s*pp+2*s*c*pq+c*c*qq;a[p][q]=a[q][p]=0;
 }return a.map((r,i)=>r[i]).sort((a,b)=>b-a);}
const D=[Math.sqrt(L),Math.sqrt(L),1,.5];
for(const e of [1e-2,1e-4,1e-6,1e-8,1e-10]){
 const K=D.map((_,i)=>D.map((__,j)=>(i>>1)===(j>>1)?(1-e)*(i===j?.75:.25)+e/4:e/4));
 for(const r of K){ok(r.every(x=>x>0),'positive');ok(Math.abs(r.reduce((a,b)=>a+b,0)-1)<1e-14,'stochastic');}
 const vals=jacobi(K.map((r,i)=>r.map((x,j)=>x*D[i]*D[j])));
 ok(vals[0]-vals[1]<2*e&&vals[1]-vals[2]>.25,'isolated near-degenerate pair');
 ok(-Math.log(vals[1]/vals[0])<4*e,'vanishing excitation');
}
console.log({limitingCompressedMarkOscillation:dB/L,checks});
