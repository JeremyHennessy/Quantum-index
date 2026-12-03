// Finite periodic Gaussian linear flux; not a compact Wilson simulation.
for(const [L,J,n] of [[3,4,24],[3,8,40],[5,4,40],[5,8,72]]) {
 const sh=n/2, phi=[], seg=[], dp=[], phase=[];
 for(let k=0;k<n;k++){
   let x=2*Math.PI*k/n;
   const s=k?Math.sin(L*x/2)/Math.sin(x/2):L;
   phi[k]=(s/L)**(2*J);seg[k]=phi[k]*s*s;dp[k]=(2*Math.sin(x/2))**2;
   phase[k]=Math.cos(x*sh);
 }
 let var0=0,cross=0,norm=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let l=0;l<n;l++){
   const a=seg[i]*seg[j]*phi[k]*phi[l];norm+=a;
   const den=dp[i]+dp[j]+dp[k]+dp[l];if(!den)continue;
   const q=a*(dp[i]+dp[j])/den;var0+=q;cross+=q*phase[k];
 }
 const ratio=(var0+Math.abs(cross))/norm;
 if(!(var0/norm>0.1 && ratio<=1+1e-11))throw Error("Hodge Gram");
 console.log({L,J,n,singleRatio:var0/norm,pairOperatorRatio:ratio,jScaledAreaNorm:norm/n**4*J**2});
}
