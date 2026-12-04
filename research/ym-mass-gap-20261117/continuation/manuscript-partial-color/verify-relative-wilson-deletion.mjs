// Deterministic checks of relative loss, log weak majorization and prefix determinant.
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
function eigen(a){
 const d=a.map(x=>x.slice()),n=d.length;
 for(let k=0;k<2000;k++){let p=0,q=1,m=0;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(Math.abs(d[u][v])>m){p=u;q=v;m=Math.abs(d[u][v]);}
  if(m<1e-14)return d.map((x,i)=>x[i]).sort((a,b)=>b-a);
  const t=Math.atan2(2*d[p][q],d[q][q]-d[p][p])/2,c=Math.cos(t),s=Math.sin(t),u=d[p][p],v=d[q][q],w=d[p][q];
  for(let i=0;i<n;i++)if(i!==p&&i!==q){let a=d[i][p],b=d[i][q];d[i][p]=d[p][i]=c*a-s*b;d[i][q]=d[q][i]=s*a+c*b;}
  d[p][p]=c*c*u+s*s*v-2*c*s*w;d[q][q]=s*s*u+c*c*v+2*c*s*w;d[p][q]=d[q][p]=0;
 }throw Error('eigen');
}
const sum=x=>x.reduce((s,y)=>s+y,0);
let count=0,ties=0,test=0;
const n=9,k=6,r=4;
for(let z=0;z<144;z++){
 const U=eye(n);
 for(let t=0;t<42;t++){let p=(t+z)%n,q=(t*3+5+z*2)%n;if(p===q)q=(q+1)%n;
  const a=.28*Math.sin((z+1)*1.32+(t+3)*.77),c=Math.cos(a),s=Math.sin(a);
  for(const u of U){const v=u[p],w=u[q];u[p]=c*v-s*w;u[q]=s*v+c*w;}
 }
 const lambda=Array.from({length:n},(_,i)=>z%4===0?Math.exp(-.35*Math.floor(i/2)):Math.exp(-(z%7+1)*.14*i));
 if(z%4===0)ties++;
 const range=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>sum(U.map((v,a)=>lambda[a]*v[i]*v[j]))));
 const overlap=s=>Array.from({length:s},(_,i)=>Array.from({length:s},(_,j)=>sum(U[i].slice(0,k).map((v,a)=>v*U[j][a]))));
 const mu=eigen(range), p=eigen(overlap(r));const lost=lambda.slice(0,r).map((x,i)=>Math.log(x/mu[i])), angles=p.map(x=>-Math.log(x)).reverse();
 const order=lost.slice().sort((a,b)=>b-a);
 for(let i=0;i<r;i++){
  if(lost[i]<-1e-11||lost[i]>angles[0]+1e-11||Math.abs(lost[i]-lost[0])>angles[0]+1e-11)throw Error('relative');
  if(sum(order.slice(0,i+1))>sum(angles.slice(0,i+1))+1e-11)throw Error('majorization');
  const pp=eigen(overlap(i+1));if(sum(lost.slice(0,i+1))>-sum(pp.map(Math.log))+1e-11)throw Error('prefix');
  test+=3;
 } count++;
}
console.log(JSON.stringify({count,ties,test}));
