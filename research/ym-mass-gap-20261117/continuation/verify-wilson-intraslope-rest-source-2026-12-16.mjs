import assert from "node:assert/strict";
const A=[[1,1,0],[0,0,1],[1,0,1]];
const V=(d)=>Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i===j&&i===2?d:(i<3&&j>=3?A[i][j-3]:j<3&&i>=3?A[j][i-3]:0)));
function eig(H){
 const m=H.map(r=>r.slice()),v=H.map((r,i)=>r.map((_,j)=>+(i===j)));
 for(let sweep=0;sweep<240;sweep++){
  let p=0,q=1;for(let i=0;i<m.length;i++)for(let j=i+1;j<m.length;j++)if(Math.abs(m[i][j])>Math.abs(m[p][q]))[p,q]=[i,j];
  if(Math.abs(m[p][q])<5e-19)break;
  const x=m[p][p],y=m[q][q],z=m[p][q],theta=.5*Math.atan2(2*z,y-x),c=Math.cos(theta),s=Math.sin(theta);
  for(let i=0;i<m.length;i++)if(i!==p&&i!==q){
   const a=m[i][p],b=m[i][q];m[i][p]=m[p][i]=c*a-s*b;m[i][q]=m[q][i]=s*a+c*b;
  }
  m[p][p]=c*c*x-2*c*s*z+s*s*y;m[q][q]=s*s*x+2*c*s*z+c*c*y;m[p][q]=m[q][p]=0;
  for(let i=0;i<v.length;i++){const a=v[i][p],b=v[i][q];v[i][p]=c*a-s*b;v[i][q]=s*a+c*b;}
 }
 return m.map((r,i)=>({e:r[i],v:v.map(row=>row[i])})).sort((x,y)=>x.e-y.e);
}
let checks=0;
const test=(condition,diag)=>{assert.ok(condition,JSON.stringify(diag));checks++};
const dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0),apply=(m,v)=>m.map(row=>dot(row,v));
for(const d of [.025,.04,.065,.1,.15,.23,.37,.6]){
 let previous=null;
 for(const a of [.002,.001,.0005,.00025,.000125]){
  const g=a*d,mat=V(d),h=mat.map((row,i)=>row.map((x,j)=>g*x+(i===j&&i>=3?1:0)));
  const [x,y,z]=eig(h);
  for(const w of [x,y,z])test(Math.hypot(...apply(h,w.v).map((u,j)=>u-w.e*w.v[j]))<1e-13,[d,a,w.e]);
  const width=(y.e-x.e)/(g*g), amp=Math.abs(-2*g*dot(x.v,apply(mat,y.v))), scaled=amp*d/(2*g*g*g);
  test(Math.abs(width-1)<5*a,[d,a,width]);
  test(z.e-y.e>g*d*.97,[d,a,z.e-y.e,g*d]);
  test(Math.abs(scaled-1)<10*a,[d,a,scaled]);
  if(previous!==null)test(Math.abs(scaled-1)<previous,[d,a,scaled,previous]);
  previous=Math.abs(scaled-1);
 }
}
console.log(checks+" finite comparison checks: residuals, energy scale and signed-source coefficient");
