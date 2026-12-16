function verify(){
 let n=0; const ck=x=>{if(!x)throw Error("check "+n);n++};
 const d=8,SEQ=Array.from({length:d},(_,i)=>i);
 const mat=f=>SEQ.map(i=>SEQ.map(j=>f(i,j)));
 const prod=(a,b)=>mat((i,j)=>SEQ.reduce((s,k)=>s+a[i][k]*b[k][j],0));
 const comm=(a,b)=>{let x=prod(a,b),y=prod(b,a);return mat((i,j)=>x[i][j]-y[i][j]);};
 const F=mat((i,j)=>((i^j)&~1)?0:((i&1)+(j&1)+1));
 const K=mat((i,j)=>i===j?((i&1)+3*((i>>1)&1)+9*((i>>2)&1)):0);
 for(let t=1;t<=64;t++){
  const E=mat((i,j)=>((i^j)&1)?0:((i>>1)+(j>>1)+t)%7-3);
  const B=mat((i,j)=>((i^j)&4)?0:((i&3)+(j&3)+t)%5-2);
  ck(comm(F,comm(K,E)).flat().every(x=>x===0));
  let both=comm(F,comm(K,B));
  ck(both.every((r,i)=>r.every((v,j)=>both[j][i]===v)));
  ck(both.flat().some(x=>x!==0));
  for(let k=0;k<4;k++){
   let block=mat((i,j)=>(i>>1)!==k||(j>>1)!==k?0:F[i][j]);
   let u=SEQ.map(i=>(i*7+t)%13-6);
   let y=block.map(r=>r.reduce((a,x,i)=>a+x*u[i],0));
   const energy=(v,m)=>v.reduce((a,x,i)=>a+(m?1+K[i][i]:1+(i&1))*x*x,0);
   ck(energy(y,true)<=40*energy(u,true));
   ck(energy(y,false)<=40*energy(u,false));
  }
 }
 for(let a=100;a<=350;a++)
  for(let exponent of [1200-a,1200+a,1400-a,500+a])ck(exponent>=500+a);
 ck(1200-351<500+351);
 return n;
}
console.log(verify()+" fixture assertions passed");
