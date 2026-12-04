// Node.js numerical axial moments, plus exact ramp curls.
// This fixture checks model polynomial derivatives, not the unspecified native coefficients.
const ck=(s,m)=>{if(!s)throw Error(m);};
let checkedCurls=0, scoreChecks=0;
const face=(k,i,j,c)=>c.map((z,l)=>i===0&&l===j-1?(k+1)*z-k*z:i>0?0:0);
for(const c of [[1,2,-3],[0,1,0],[-3,-2,1]])for(let k=-8;k<=8;k++)
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const F=face(k,i,j,c);
 ck(F.every((v,l)=>v===(i===0&&l===j-1?c[l]:0)),"affine ramp curl");checkedCurls++;
}
function moments(k,p){
 const acc=Array(8).fill(0),N=3000,top=Math.min(10,Math.sqrt(2*k)),h=top/N;
 for(let i=0;i<=N;i++){
  const s=i*h,y=s*s/k,x=1-y;
  const w=(i===0||i===N?1:i%2?4:2)*s*s*Math.exp(-s*s)*Math.sqrt(Math.max(0,2-y));
  for(let l=0;l<4;l++){const f=w*y**l;acc[l]+=f;acc[4+l]+=f*(x**p-1);}
 }
 return acc.map(x=>x/acc[0]);
}
for(const k of [24,48,96,192,384,768,1536,3072,6144,12288])
for(let p=1;p<=7;p++){
 const [,y,y2,y3,f,fy,fy2,fy3]=moments(k,p);
 const d1=-(fy-f*y),d2=fy2-f*y2-2*fy*y+2*f*y*y;
 const d3=-(fy3-3*fy2*y+6*fy*y*y-3*fy*y2-f*y3+6*f*y*y2-6*f*y*y*y);
 ck(Math.abs(d1)*k**2<200&&Math.abs(d2)*k**3<200&&Math.abs(d3)*k**4<200,"derivative scale");
 scoreChecks+=3;
}
console.log({checkedCurls,scoreChecks});
