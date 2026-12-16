function verify(){
 let n=0;const ck=b=>{if(!b)throw Error("fixture "+n);++n};
 const k=[0,1,1,2,3,3],m=k.length,idx=[0,1,2,3,4,5],mat=f=>idx.map(i=>idx.map(j=>f(i,j)));
 const add=(a,b,sgn=1)=>mat((i,j)=>a[i][j]+sgn*b[i][j]);
 const mul=(a,b)=>mat((i,j)=>idx.reduce((s,l)=>s+a[i][l]*b[l][j],0));
 const comm=(a,b)=>add(mul(a,b),mul(b,a),-1);
 const inv=a=>mat((i,j)=>k[i]===k[j]?0:a[i][j]/(k[i]-k[j]));
 const diag=a=>mat((i,j)=>k[i]===k[j]?a[i][j]:0);
 const near=(x,y)=>Math.abs(x-y)<1e-8;
 const K=mat((i,j)=>i===j?k[i]:0);
 for(let t=0;t<97;t++){
  const mk=s=>mat((i,j)=>(Math.min(i,j)*7+Math.max(i,j)*13+s*t)%19-9);
  const F=mk(2),D=diag(mk(3)),R=mk(5),H=add(add(K,D),R),Fd=diag(F),Fo=add(F,Fd,-1);
  const A=inv(Fo),C=inv(comm(D,A)),P=add(A,C,-1);
  const q=add(comm(D,C),comm(R,P),-1);
  const res=add(comm(H,P),q);
  for(let i=0;i<m;i++)for(let j=0;j<m;j++){
   ck(near(res[i][j],Fo[i][j]));
   ck(near(P[i][j],-P[j][i]));
   ck(k[i]!==k[j]||near(comm(D,C)[i][j],0));
  }
 }
 for(let h=100;h<=450;h++)
  for(let p of [1400-h,1600-h,2400-h,1200+h,500+h])ck(p>=500+h);
 ck(1400-451<500+451 && 1600-451>500+451);
 return n;
}
console.log(verify()+" fixture assertions passed");
