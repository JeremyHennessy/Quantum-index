
let checks=0;const ok=(x,m)=>{if(!x)throw Error(m);checks++};
for(const N of [5,6,7,8])for(let mu=0;mu<4;mu++){
 const y=[];for(let nu=0;nu<4;nu++)if(nu!==mu)for(const a of [-1,1]){let p=[0,0,0,0];p[nu]=(a+N)%N;y.push(p)}
 for(let i=0;i<6;i++)for(let j=0;j<i;j++){
    const dims=y[i].map((x,n)=>Math.min(Math.abs(x-y[j][n]),N-Math.abs(x-y[j][n])));
    ok(!(dims.filter(d=>d>0).length===1&&dims.includes(1)),'no shared plaquette for parallel links');
 }
}
// 2Pdiag(w)P is the quadratic matrix with an exact denominator 36.
for(let z=0;z<1200;z++){
 const w=Array.from({length:6},(_,i)=>(z*(7+i)+i*i*13+11)%23-11);
 const S=w.reduce((a,b)=>a+b,0),Q=w.reduce((a,b)=>a+b*b,0);
 const B=w.map((_,i)=>w.map((__,j)=>(i===j?36*w[i]:0)-6*w[i]-6*w[j]+S));
 let norm=0;for(let i=0;i<6;i++){
   ok(B[i].reduce((a,b)=>a+b,0)===0,'common mode null');
   ok(B[i][i]===24*w[i]+S,'private quadratic');
   for(let j=0;j<6;j++)norm+=B[i][j]**2;
 }
 ok(norm===864*Q+36*S*S,'Gaussian variance Gram');
 ok(B.reduce((a,r,i)=>a+r[i],0)===30*S,'conditional mean constant');
}
// Independent exact three-point law moments: {-sqrt(3),0,+sqrt(3)} symbolic
// 6-fold total sum is checked using scalar moments with E X²=1, E X⁴=3.
for(let trial=0;trial<100;trial++){
 const w=Array.from({length:6},(_,i)=>(trial*(13+i)+17*i*i)%31-15);
 const B=w.map((_,i)=>w.map((__,j)=>(i===j?36*w[i]:0)-6*w[i]-6*w[j]+w.reduce((a,b)=>a+b,0)));
 let v=0,mean=0;
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
   if(i===j)mean+=B[i][j];
   for(let k=0;k<6;k++)for(let l=0;l<6;l++){
    const c=Array(6).fill(0);for(const n of [i,j,k,l])c[n]++;
    const m=c.some(x=>x%2)?0:c.includes(4)?3:1;
    v+=m*B[i][j]*B[k][l];
   }
 }
 ok(v-mean**2===2*B.reduce((s,row)=>s+row.reduce((a,b)=>a+b*b,0),0),'independent product moment check');
}
console.log('PASS '+checks+' nonoverlap, signed profiles, Gaussian Gram and exact product-moment checks');
