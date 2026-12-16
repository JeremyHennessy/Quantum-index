// Run with Node, or as a plain JS script in an isolate.
function verify() {
 let checks=0;
 const ck=(b)=>{if(!b)throw Error("fixture "+checks);++checks};
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 const tr=a=>a[0].map((_,i)=>a.map(r=>r[i]));
 const mm=(a,b)=>a.map(r=>tr(b).map(c=>dot(r,c)));
 const sq=a=>a.reduce((s,r)=>s+dot(r,r),0);
 let H=[[1]];
 for(let d=0;d<8;d++){
   const n=H.length,A=H.map(r=>r.map(x=>x/n)),G=mm(A,tr(A));
   ck(sq(A)===1);
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)ck(G[i][j]===(i===j?1/n:0));
   for(let k=0;k<12;k++){
     const V=Array.from({length:n},(_,i)=>[i%5-k,i%3+k, i%7-3]);
     ck(sq(mm(A,V))*n===sq(V));
     const u=Array.from({length:n},(_,i)=>i%2?-1:1);
     const C=u.map(x=>u.map(y=>x*y/n));
     const Y=u.map(x=>[x*(k+1),0,0]);
     ck(sq(C)===1 && sq(mm(C,Y))===n*(k+1)**2);
     // Trace identity via matrix multiplication independent of direct action.
     const K=mm(Y,tr(Y)), CT=tr(C), T=mm(mm(C,K),CT);
     ck(T.reduce((s,r,i)=>s+r[i],0)===sq(mm(C,Y)));
   }
   H=H.map(r=>r.concat(r)).concat(H.map(r=>r.concat(r.map(x=>-x))));
 }
 return checks;
}
console.log(verify()+" checks passed");
