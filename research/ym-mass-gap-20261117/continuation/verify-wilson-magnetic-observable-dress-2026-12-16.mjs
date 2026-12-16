function verify(){
 let n=0;const ck=b=>{if(!b)throw Error("fixture "+n);++n};
 const k=[0,1,1,2,2,3],ii=[0,1,2,3,4,5],mat=f=>ii.map(i=>ii.map(j=>f(i,j)));
 const add=(a,b,s=1)=>mat((i,j)=>a[i][j]+s*b[i][j]);
 const mul=(a,b)=>mat((i,j)=>ii.reduce((s,l)=>s+a[i][l]*b[l][j],0));
 const br=(a,b)=>add(mul(a,b),mul(b,a),-1);
 const avg=a=>mat((i,j)=>k[i]===k[j]?a[i][j]:0);
 const inv=a=>mat((i,j)=>k[i]===k[j]?0:a[i][j]/(k[i]-k[j]));
 const K=mat((i,j)=>i===j?k[i]:0),near=(x,y)=>Math.abs(x-y)<1e-8;
 for(let t=1;t<=104;t++){
  const mk=s=>mat((i,j)=>(Math.min(i,j)*13+Math.max(i,j)*7+s*t)%23-11);
  const D=avg(mk(3)),R=mk(2),R0=avg(R),H=add(add(K,D),R);
  const B=inv(br(add(R,R0,-1),D)),C=inv(br(D,B)),U=add(C,B,-1),Z=add(D,U);
  const A=br(R0,D),G=br(D,C),L=br(R,U),chain=add(add(A,G),L),actual=br(H,Z);
  for(let i=0;i<k.length;i++)for(let j=0;j<k.length;j++){
   ck(near(chain[i][j],actual[i][j]));ck(near(Z[i][j],Z[j][i]));
   ck(k[i]!==k[j]||near(U[i][j],0));ck(k[i]!==k[j]||near(G[i][j],0));
  }
  for(let T of [br(D,A),br(U,A),br(D,G),br(D,L)])ck(near(T[0][0],0));
 }
 for(let a=100;a<=550;a++){
  for(let e of [1600-a,1800-a,1800-a,1600-a,2400-a,500+a,1400+a,1200+a])ck(e>=500+a);
 }
 ck(1600-551<500+551);
 return n;
}
console.log(verify()+" fixture assertions passed");
