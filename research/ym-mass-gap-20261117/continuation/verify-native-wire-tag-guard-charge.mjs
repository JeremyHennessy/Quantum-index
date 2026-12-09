const ck=(x,msg)=>{if(!x)throw Error(msg);};
const near=(a,b)=>Math.abs(a-b)<=2e-11*Math.max(1e-24,Math.abs(a),Math.abs(b));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0)));
const tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const hs=A=>A.flat().reduce((s,x)=>s+x*x,0);
const mask=(M,kept)=>M.map((r,i)=>r.map((x,j)=>kept(i,j)?x:0));
const diag=(z,p)=>z.map((v,i)=>z.map((_,j)=>i===j?v**p:0));
const sch4=(M,A,y,Z)=>hs(mul(tr(mul(M,diag(A,y))),mul(M,diag(A,y))))/Z;
const sch2=(M,A,y,Z)=>hs(mul(M,diag(A,y)))/Z;
const W=[[9/25,12/25],[12/25,16/25],[-4/5,3/5]];
ck(near(hs(mul(tr(W),W)),2)&&near(mul(tr(W),W)[0][1],0),"physical isometry");
let oriented=0,cuts=0,jensen=0,clock=0,pressures=0,variance=0;
for(const a1 of [.32,.53,.71,.92,.997])for(const h of [5,9,12,17])for(const pad of [1,2]){
 const g=Math.min(Math.floor(h/3),pad), b=h-2*g, A=[1,a1];
 for(const N of [4*h+2,5*h+(h&1),8*h,18*h]){
  const Z=1+a1**N,lambda=4*g/N,p=N/2-h;
  const mu=[0,1,2].map(i=>W[i][0]**2+W[i][1]**2*a1**N).map(v=>v/Z);
  ck(near(mu.reduce((s,x)=>s+x,0),1),"unit one-wire probability");
  ck(near(N*(.5-g/N)-b,p+g),"right guard allocation");
  ck(Number.isInteger(N/2-2*b)&&Number.isInteger(N-2*b),"entire original-period integer source clocks");clock++;
  for(const i of [0,1,2])for(const alpha of [N/4,g]){
   const v=W[i][0]**2+W[i][1]**2*a1**(2*alpha);
   ck(v**(N/(2*alpha))<=mu[i]*Z*(1+2e-12),"compressed Gibbs Jensen");
   jensen++;
  }
  for(const x of [-1,.1,.8])for(const y of [.2,1.07,2])for(const z of [-.6,.33]){
   const M=[[x,y],[y,z]],P=mul(diag(A,g),mul(M,diag(A,g)));
   const S=mask(mul(diag(A,p),P),(i,j)=>i<j).map(r=>r.map(v=>v/Math.sqrt(Z)));
   const L=mul(W,mul(S,tr(W)));
   ck(near(hs(L),y*y*a1**(2*g)/Z),"exact oriented physical band in wire coordinates");oriented++;
   const C4P=sch4(P,A,N/4-h,Z),C2M=sch2(M,A,N/2-b,Z),C4M=sch4(M,A,N/4-b,Z);
   for(const pick of [1,2,3,4,5,6,7]){
    const m=mu.reduce((s,v,i)=>s+((pick>>i)&1?v:0),0),keep=i=>(pick>>i)&1;
    const left=hs(mask(L,(i)=>keep(i))),right=hs(mask(L,(_i,j)=>keep(j)));
    const union=hs(mask(L,(i,j)=>keep(i)||keep(j))),retained=hs(mask(L,(i,j)=>!keep(i)&&!keep(j)));
    ck(near(union+retained,hs(L))&&union<=left+right+2e-15,"orthogonal tag accounting");
    ck(left<=8*Math.sqrt(m*C4P)*(1+2e-11),"actual lower endpoint rare bound");
    ck(right<=8**lambda*m**(2*g/N)*C2M**(1-lambda)*C4M**(lambda/2)*(1+2e-11),"existing-guard higher endpoint rare bound");
    cuts++;
   }
  }
 }
}
// Independent scalar inequality: bounded nonnegative plaquette prices in the exact mgf
// can only improve the upper-tail Poisson comparator. This is not a simulated Wilson law.
for(const mr of [1,3,12,53,88])for(const beta of [1.4,3.1,10])for(const k of [1.05,1.15,2,4,9]){
 const u=k*mr*beta, rate=mr*beta*(k*Math.log(k)-k+1);
 ck(near(Math.exp(-Math.log(k)*u+mr*beta*(k-1)),Math.exp(-rate)),"Chernoff optimum");
 for(const Q of [0,.1,1,mr*beta,2*mr*beta]){
  ck(Math.exp(-(k-1)*Q)<=1,"physical nonnegative mark charge");
  pressures++;
 }
}
console.log(JSON.stringify({oriented,cuts,jensen,clock,pressures}));