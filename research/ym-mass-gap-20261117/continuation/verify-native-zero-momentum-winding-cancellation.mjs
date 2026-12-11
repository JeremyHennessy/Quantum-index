// Exact signed offset and circular cancellation checks. Run with node.
function verify(){
 const must=(b,m)=>{if(!b)throw Error(m)};
 const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
 const C6=E.map(a=>E.map(b=>{const j=a.filter(x=>b.includes(x)).length;return j===2?10:j===1?1:-2;}));
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),n=3;
 const contract=(a,b)=>a.reduce((s,x,i)=>s+x*dot(C6[i],b),0);
 let periods=0, separated=0,contacts=0,nonScalar=0,projection=0;
 for(const N of [13,16,23,29,41,58]){
  const modulus=k=>((k%N)+N)%N;
  for(let h=0;h<N;h++){
   let re=0,im=0;
   for(let k=1;k<N;k++){
     re+=Math.cos((2*Math.PI*k*h)/N);
     im+=Math.sin((2*Math.PI*k*h)/N);
   }
   must(Math.abs(re/N-((h===0?1:0)-1/N))<2e-13&&Math.abs(im/N)<2e-13,'zero-spatial exact curl projection');
   projection++;
  }
  for(let trial=0;trial<48;trial++){
   const U=Array.from({length:3},(_,i)=>[(trial%11)-5+i,(trial%7)+2-i,0]);
   const V=Array.from({length:3},(_,i)=>[(trial%5)+i,(trial%13)-9-i,0]);
   const c=(trial%6)-2,d=(trial%8)-3;
   for(let i=0;i<n;i++){U[i][2]=c-U[i][0]-U[i][1];V[i][2]=d-V[i][0]-V[i][1];}
   const alpha=Array(6).fill(c),gamma=Array(6).fill(d),pure=contract(alpha,gamma);
   must(pure===72*c*d,'pure winding check');
   for(let lag=0;lag<N;lag++){
    let hit=0,raw=0;
    for(let a=0;a<3;a++)for(let b=0;b<3;b++){
      const a0=modulus(lag+b)===modulus(a)?1:0;
      const product=U.reduce((s,row,i)=>s+row[a]*V[i][b],0);raw+=product*(N*a0-1);hit+=product*a0;
    }
    const total=pure+24*raw;
    must(total===24*N*hit,'cancel every constant piece');
    if(Math.min(lag,N-lag)>2){must(total===0,'separated must cancel');separated++;}
    else contacts++;
   }
   periods++;
  }
 }
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  let x=Array.from({length:6},(_,k)=>+(i===k)),y=Array.from({length:6},(_,k)=>+(j===k));
  const v=contract(x,y)-24*dot(x.slice(0,3),y.slice(0,3));
  must(v===(i===j&&i<3?-14:C6[i][j]),'polarized residual');nonScalar++;
 }
 return {periods,separated,contacts,projection,nonScalar};
}
console.log(JSON.stringify(verify()));
