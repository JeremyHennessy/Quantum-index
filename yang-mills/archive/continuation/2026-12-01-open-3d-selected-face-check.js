function orientationCheck() {
  const id=[1,0,0,0];
  const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
  const inv=([a,b,c,d])=>[a,-b,-c,-d];
  let seed=319;
  const r=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32)*2-1;
  const q=()=>{const v=[r(),r(),r(),r()]; const n=Math.hypot(...v);return v.map(x=>x/n);};
  let error=0,count=0; const checks=[];
  for(const b of [1,2,3,5,8]) for(let run=0;run<7;run++) {
    const grid=(f)=>Array.from({length:b+1},()=>Array.from({length:b+1},()=>Array.from({length:b+1},f)));
    const xy=grid(q),xz=grid(q),yz=grid(q),y=grid(()=>id),z=grid(()=>id);
    let d=0;
    const c=(h,k)=>{for(let j=0;j<4;j++)error=Math.max(error,Math.abs(h[j]-k[j]));count++;d++;};
    for(let j=0;j<b;j++)for(let k=0;k<=b;k++)for(let i=0;i<b;i++) {
      y[i+1][j][k]=mul(xy[i][j][k],y[i][j][k]);
      c(xy[i][j][k],mul(y[i+1][j][k],inv(y[i][j][k])));
    }
    for(let k=0;k<b;k++){
      for(let j=0;j<b;j++){
        z[0][j+1][k]=mul(yz[0][j][k],z[0][j][k]);
        c(yz[0][j][k],mul(z[0][j+1][k],inv(z[0][j][k])));
      }
      for(let j=0;j<=b;j++)for(let i=0;i<b;i++){
        z[i+1][j][k]=mul(xz[i][j][k],z[i][j][k]);
        c(xz[i][j][k],mul(z[i+1][j][k],inv(z[i][j][k])));
      }
    }
    if(d!==3*b*(b+1)**2-(b+1)**3+1)throw Error("rank");
    if(run===0)checks.push([b,d]);
  }
  return {count,error,checks};
}
console.log(orientationCheck());