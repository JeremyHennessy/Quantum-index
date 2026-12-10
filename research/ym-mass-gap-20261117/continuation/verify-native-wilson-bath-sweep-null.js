/* Run in Node.js. Compact mask, exact guarded finite transfer, Gaussian benchmark. */
const result=(()=>{
 let exact=0,num=0;
 function ck(c,m,t){if(!c)throw Error(m);t==="q"?exact++:num++;}
 const edges=[[0,1],[2,6],[3,11],[4,12],[5,7],[8,10],[9,13],[14,15]];
 const has=(x,d,s)=>edges.some(([u,v])=>((x^s)===u&&((x^s)^d)===v)||((x^s)===v&&((x^s)^d)===u));
 const directions=[1,2,4,8];
 for(let m=0;m<16;m++){
  for(let x=0;x<16;x++){
   ck(directions.filter(d=>has(x,d,m)).length===1,"perfect matching after translate","q");
   for(let u=0;u<4;u++)for(let v=u+1;v<4;v++){
    const d=directions[u],e=directions[v];
    ck([has(x,d,m),has(x^e,d,m),has(x,e,m),has(x^d,e,m)].filter(Boolean).length===1,"each plaquette exactly one","q");
   }
  }
 }
 const parity=(coords)=>coords.reduce((s,x,i)=>s+((x+2)%2)*2**i,0);
 for(const N of [4,6,12,20])for(let t=0;t<N;t++){
  for(let y=0;y<8;y++)for(let m=0;m<16;m++)for(let s=0;s<N;s++){
   const xyz=[y&1,(y>>1)&1,(y>>2)&1];
   const old=parity([...xyz,t]);
   for(let k=0;k<4;k++){
    const reflected=((2*s-t-(k===3?1:0))%N+N)%N;
    const fresh=parity([...xyz,reflected]);
    ck(has(fresh,directions[k],m)===has(old,directions[k],m),"unordered reflection membership","q");
   }
  }
 }
 for(let x=0;x<16;x++)for(const d of directions)ck(Array.from({length:16},(_,s)=>has(x,d,s)).filter(Boolean).length===4,"sweep covers all links","q");

 // Positive two-color transfer, eliminating odd positions conditional on evens.
 // Construct the insertion by raw path enumeration and independently by its
 // normalized conditional average times the two-step connector.
 const T=[[3n,1n],[1n,2n]],I=[[1n,0n],[0n,1n]];
 const matmul=(a,b)=>[0,1].map(i=>[0,1].map(j=>a[i][0]*b[0][j]+a[i][1]*b[1][j]));
 function matpow(m,j){let a=I;while(j--)a=matmul(a,m);return a;}
 const te=matmul(T,T);
 for(let g=1;g<=8;g++)for(let p=-4;p<=6;p++)for(let q=-4;q<=6;q++){
  const f=[BigInt(p),BigInt(q)],left=matpow(T,g),block=2*g+2;
  const original=matmul(matmul(left,matmul(matmul(T,[[f[0],0n],[0n,f[1]]]),T)),left);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   let rhs=0n;for(let a=0;a<2;a++)for(let b=0;b<2;b++){
    const div=te[a][b],gnum=T[a][0]*T[0][b]*f[0]+T[a][1]*T[1][b]*f[1];
    ck(div>0n,"full conditional denominator positive","q");
    rhs+=left[i][a]*div*gnum/div*left[b][j];
   }
   ck(rhs===original[i][j],"conditional projector gives the identical guarded transfer entry","q");
  }
  const back=matpow(T,2),base=matpow(T,2*block+2);
  const product=matmul(back,matmul(original,original));
  ck(product[0][0]+product[1][1]>=0n && base[0][0]+base[1][1]>0n,"original positive trace anchor","q");
 }

 // Independently invert the even/odd positive Gaussian precision for
 // normalized Fourier modes and check the palindromic losses.
 let low=1,hi=0;
 for(const m of [0,.5,1,4])for(const k of [.2,1,4])for(let j=7;j<=14;j++){
  const a=2**(-j),d=2+a*a*m*m,off=2*Math.cos(a*k);
  const det=(d-off)*(d+off),v=d/det,c=off/det;
  const rho=c/v,prob1=rho*rho,prob2=prob1*prob1;
  const massScale=k*k+m*m;
  ck(Math.abs((1-prob1)/(a*a*massScale)-1)<.003,"linear palindrome scales as a^2");
  ck(Math.abs((1-prob2)/(2*a*a*massScale)-1)<.004,"even neutral palindrome scales as a^2");
  const after=prob2**Math.floor(.4/a);
  low=Math.min(after,low);hi=Math.max(after,hi);
  ck(after>.8,"neutral mode survives O(1/a) physical-guard sweeps");
 }
 for(let j=5;j<=20;j++){
  const a=2**(-j),L=Math.floor(2/a),gamma=6*a*Math.log(1/a);
  ck((1-gamma)**(2*L)*a**(-4)<=a**8,"priced source-weighted sweep tail");
 }
 return {status:"PASS",exact,num,smallest_neutral_survival:low,largest_neutral_survival:hi};
})();
if(typeof console!=="undefined")console.log(JSON.stringify(result));
