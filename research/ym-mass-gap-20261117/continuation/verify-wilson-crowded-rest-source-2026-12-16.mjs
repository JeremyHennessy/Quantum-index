import assert from "node:assert/strict";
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
const test=(ok,data)=>{assert.ok(ok,JSON.stringify(data));checks++};
const C=[[1/Math.sqrt(2),1],[1,-Math.sqrt(2)]], D=[1,2];
const B=C.map(a=>C.map(b=>a.reduce((r,x,j)=>r+x*b[j]/(D[j]*D[j]),0)));
const L=C.map(a=>C.map(b=>a.reduce((r,x,j)=>r+x*b[j]/D[j],0)));
const E=[[1,0],[0,2]], targetGap=Math.sqrt(17)/4, targetMark=2*Math.sqrt(2/17);
for(let i=0;i<2;i++)for(let j=0;j<2;j++)test(Math.abs(L[i][j]-E[i][j])<1e-15,[L]);
test(Math.abs(Math.hypot(B[0][0]-B[1][1],2*B[0][1])-targetGap)<1e-15,[B]);
let prev=[Infinity,Infinity];
for(let k=3;k<=10;k++){
 const g=2**(-k), d=g;
 const K=[0,0,1,2];
 const h=K.map((x,i)=>K.map((_,j)=>i===j?x+(i===1?g*d:0):(i<2&&j>=2?g*C[i][j-2]:j<2&&i>=2?g*C[j][i-2]:0)));
 const [x,y,z,t]=eig(h);
 for(const u of [x,y,z,t]){
  const residual=Math.hypot(...h.map((row,i)=>row.reduce((r,a,j)=>r+a*u.v[j],0)-u.e*u.v[i]));
  test(residual<1e-13,[k,u.e,residual]);
 }
 const ratioGap=(y.e-x.e)/g**4,mark=Math.abs(2*(x.v[2]*y.v[2]+2*x.v[3]*y.v[3])),ratioMark=mark/g**2;
 test(Math.abs((x.e+g*g)/g**4-(B[0][0]+B[1][1]-targetGap)/2)<30*g*g,[k,x.e]);
 test(Math.abs(ratioGap-targetGap)<30*g*g,[k,ratioGap,targetGap]);
 test(Math.abs(ratioMark-targetMark)<30*g*g,[k,ratioMark,targetMark]);
 test(Math.abs(ratioGap-targetGap)<prev[0]&&Math.abs(ratioMark-targetMark)<prev[1],[k,ratioGap,ratioMark,prev]);
 prev=[Math.abs(ratioGap-targetGap),Math.abs(ratioMark-targetMark)];
 const signed=2*(x.v[2]*y.v[2]+2*x.v[3]*y.v[3]), wrong=signed-2*g*g*x.v[1]*y.v[1];
 test(Math.abs(wrong)<30*g**4,[k,wrong]);
 test(1+x.e>.95&&z.e>.9,[k,x.e,z.e]);
}
console.log(checks+" independent real-matrix, residual and scaling checks");
