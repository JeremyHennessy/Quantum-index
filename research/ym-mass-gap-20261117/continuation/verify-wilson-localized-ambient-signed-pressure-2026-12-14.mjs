// Independent finite checks for the cubic signed-source pressure domination.
const ck=(v,M)=>{if(!v) throw Error(M)};
const eq=(v,w,t,M)=>ck(Math.abs(v-w)<=t,M+": "+v+" != "+w);
let state=135779;
const U=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/2**32);
let geometry=0, split=0, determinants=0, native=0, covariance=0;
for(const L of [4,8]){
 const V=L**3,len=[1,L,L*L],co=(x,j)=>(Math.floor(x/len[j])%L);
 const to=(x,j,s=1)=>x+len[j]*(((co(x,j)+s+L)%L)-co(x,j));
 const marks=Array.from({length:V},()=>2*U()-1);
 const E=new Map(), P=new Map();const pkey=(x,j,k)=>x*9+j*3+k;
 for(let x=0;x<V;x++)for(let j=0;j<3;j++){
   E.set(x*3+j,[]);
   for(let k=j+1;k<3;k++)P.set(pkey(x,j,k),[]);
 }
 for(let c=0;c<V;c++)for(let j=0;j<3;j++){
   const [r,s]=[0,1,2].filter(k=>k!==j);
   [c,to(c,r),to(c,s),to(to(c,r),s)].forEach(x=>E.get(x*3+j).push(c));
   for(let k=j+1;k<3;k++){
     const n=3-j-k;
     [c,to(c,n)].forEach(x=>P.get(pkey(x,j,k)).push(c));
   }
 }
 for(const cs of E.values()){ck(cs.length===4&&new Set(cs).size===4,"four edge shares");geometry++;}
 for(const cs of P.values()){ck(cs.length===2&&new Set(cs).size===2,"two face shares");geometry++;}
 function verifySplit(x,dirs,cs,total,axis){
   const cross=dirs.includes(axis),here=co(x,axis),prev=(here+L-1)%L;
   const plus=cs.filter(c=>co(c,axis)===here),minus=cs.filter(c=>co(c,axis)===prev);
   ck(cross?(plus.length===cs.length&&!minus.length):(plus.length===minus.length&&plus.length*2===cs.length),"true crossing versus half ends");
   let v=plus.reduce((a,c)=>a+marks[c]/total,0),u=minus.reduce((a,c)=>a+marks[c]/total,0);
   if(!cross){
     const mapped=minus.map(c=>to(c,axis)).sort((a,b)=>a-b);
     ck(mapped.join(",")===plus.slice().sort((a,b)=>a-b).join(","),"same copied transverse half profile");
     ck(.5-v>0&&.5-u>0,"positive half action");
   }else ck(1-v>0,"positive crossing action");
   eq(v+u,cs.reduce((a,c)=>a+marks[c]/total,0),1e-14,"assembled face or edge");
   split++;
 }
 for (const [id,cs] of E) for(let d=0;d<3;d++)verifySplit(Math.floor(id/3),[id%3],cs,4,d);
 for (const [id,cs] of P) for(let d=0;d<3;d++)verifySplit(Math.floor(id/9),[Math.floor((id%9)/3),id%3],cs,2,d);
 // Cubical geometry: any affine sample, both on centers and original site, gives
 // the exact same edge midpoint or face-center evaluation away from a periodic wrap.
 const affine=(xyz)=>.7+.23*xyz[0]-.19*xyz[1]+.37*xyz[2];
 const coords=x=>[0,1,2].map(j=>co(x,j));
 const val=x=>affine(coords(x)),cval=c=>affine(coords(c).map(k=>k+.5));
 for(let x=0;x<V;x++){
   if(coords(x).some(d=>d===0||d===L-1)) continue;
   for(let i=0;i<3;i++){
     eq((val(x)+val(to(x,i)))/2,E.get(x*3+i).reduce((a,c)=>a+cval(c)/4,0),1e-14,"native edge exact affine match");
     native++;
     for(let j=i+1;j<3;j++){
       eq([x,to(x,i),to(x,j),to(to(x,i),j)].reduce((a,k)=>a+val(k)/4,0),P.get(pkey(x,i,j)).reduce((a,c)=>a+cval(c)/2,0),1e-14,"native face exact affine match");
       native++;
     }
   }
 }
 if(L!==4) continue;
 // Small genuine periodic Gaussian bond-action partition (independent test, not SU(2)).
 const logZ=(t,eta)=>{
   const a=Array.from({length:V},(_,i)=>Float64Array.from({length:V},(_,j)=>i===j?eta:0));
   for(const [id,cs] of E){
     const x=Math.floor(id/3),y=to(x,id%3),q=.5*(1-cs.reduce((d,c)=>d+t[c]/4,0));
     a[x][x]+=q;a[y][y]+=q;a[x][y]-=q;a[y][x]-=q;
   }
   let ans=0;
   for(let i=0;i<V;i++){
     const q=Math.sqrt(a[i][i]);ck(q>0,"massive covariance");ans-=Math.log(q);
     for(let j=i+1;j<V;j++)a[j][i]/=q;
     for(let j=i+1;j<V;j++)for(let k=i+1;k<=j;k++)a[j][k]-=a[j][i]*a[k][i];
   }
   return ans;
 };
 for(const eta of [.005,.03,.25,2])for(let q=0;q<8;q++){
   const t=Array.from({length:V},()=>1.8*(U()-.5)),z=logZ(t,eta);
   const cst=t.reduce((a,s)=>a+logZ(Array(V).fill(s),eta)/V,0);
   ck(z<=cst+2e-11,"homogeneous pressure dominates signed field");
   for(let d=0;d<3;d++){
     let b=0;for(let i=0;i<L;i++)b+=logZ(t.map((_,x)=>t[to(x,d,i-co(x,d))]),eta)/L;
     ck(z<=b+2e-11,"one-axis copied-pattern whole-step domination");determinants++;
   }
 }
}
// Reflection-positive row and cross-mode Cauchy with distinct source weights.
for(let k=0;k<24;k++){
 const lambda=[1,.1+.8*U(),.7*U(),0],L=8+4*(k%5);
 const matrix=()=>{const A=Array.from({length:4},()=>[]);for(let i=0;i<4;i++)for(let j=i;j<4;j++)A[i][j]=A[j][i]=2*U()-1;return A;};
 const A=matrix(),B=matrix(),Z=lambda.reduce((s,a)=>s+a**L,0);
 const C=(A,B,r)=>A.reduce((s,row,i)=>s+row.reduce((v,a,j)=>v+a*B[i][j]*lambda[i]**(r-1)*lambda[j]**(L-r-1),0),0)/Z;
 for(let r=1;r<=L/2;r++){
  ck(Math.abs(C(A,B,r))<=Math.sqrt(C(A,A,r)*C(B,B,r))+1e-13,"transverse cross-vector spectral Cauchy");
  covariance++;
 }
}
console.log(JSON.stringify({geometry,split,determinants,native,covariance},null,2));
