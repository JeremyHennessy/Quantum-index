let n=0;
const ck=(v,m)=>{if(!v)throw Error(m);n++;};
const ip=(u,v)=>u.reduce((a,x,i)=>a+x*v[i],0);
const U=[[.5,.5,.5,.5],[Math.SQRT1_2,-Math.SQRT1_2,0,0],[0,0,Math.SQRT1_2,-Math.SQRT1_2],[.5,.5,-.5,-.5]];
const ik=[0,1,2,3];
const mat=f=>ik.map(i=>ik.map(j=>f(i,j)));
const form=(x,M,y)=>ip(x,M.map(r=>ip(r,y)));
const close=(a,b)=>Math.abs(a-b)<1e-9*Math.max(1,Math.abs(a),Math.abs(b));
let diff=0;
for(const L of [[1,.57,.42,.25],[1,.58,.61,.29],[1,.32,.32,.22]])for(const m of [1,2,3])for(const N of [7,8,11]){
 if(N<=2*m)continue;
 const A=d=>mat((i,j)=>ik.reduce((v,k)=>v+U[k][i]*U[k][j]*L[k]**d,0));
 const B=A(m), Bn=A(N-m), H=A(N), Z=L.reduce((v,l)=>v+l**N,0), W=A(N-2*m);
 ck(B.flat().every(x=>x>0),"positive");
 for(const z of [.08,.4,1.7]){
 const C=mat((i,j)=>z*(U[1][i]*U[2][j]+U[2][i]*U[1][j]+.4*U[3][i]*U[3][j]));
 const R=mat((i,j)=>C[i][j]/B[i][j]);
 ck(C.every(r=>close(r.reduce((s,x)=>s+x,0),0)),"balanced");
 const av=(f,hybrid)=>ik.reduce((v,i)=>v+ik.reduce((x,j)=>x+f(R[i][j])*B[i][j]*(hybrid?H[i][i]:Bn[i][j])/Z,0),0);
 ck(close(av(()=>1,false),1)&&close(av(()=>1,true),1),"normalized");
 diff+=Math.abs(av(x=>x*x,false)-av(x=>x*x,true));
 for(const p of [3,4,6])for(const b of [.3,.7,1.2,2.1])for(const kx of [.2,1]){
 const d=1-Math.exp(-m*b), M=av(x=>Math.abs(x)**p,false)+av(x=>Math.abs(x)**p,true), cap=kx*(M/d**2)**(1/p);
 const WT=mat((i,j)=>Math.abs(R[i][j])>cap?C[i][j]:0);
 const clip=mat((i,j)=>C[i][j]-WT[i][j]);
 const row=clip.map(r=>r.reduce((s,x)=>s+x,0));
 const D=mat((i,j)=>clip[i][j]-(i===j?row[i]:0));
 const explicit=(f,g)=>ik.reduce((v,i)=>v+ik.reduce((x,j)=>x+clip[i][j]*(f[i]-f[j])*(g[j]-g[i])/2,0),0);
 for(const u of U)for(const v of U)ck(close(form(u,D,v),explicit(u,v)),"difference form");
 const E=L.map(x=>-Math.log(x));let w=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(E[i]<E[j]&&E[j]<=b)w+=L[i]**(N-2*m)*form(U[i],C,U[j])**2/Z;
 ck(w<=3*Math.exp(2*m*b)*(d*d*cap*cap+M*cap**(2-p))+1e-10,"clipped moment gain"); if(kx===1)ck(w<=6*Math.exp(2*m*b)*d**(2-4/p)*M**(2/p)+1e-10,"optimized gain");
 const loop=ik.reduce((v,i)=>v+ik.reduce((x,j)=>x+ik.reduce((y,k)=>y+WT[i][j]*WT[j][k]*W[k][i]/Z,0),0),0);
 ck(loop>=-1e-9&&loop<=av(x=>Math.abs(x)>cap?x*x:0,false)+1e-10,"same-period CS");
 }
 }}
ck(diff>0,"hybrid is not original loop");
console.log(n+" finite independent checks passed");
