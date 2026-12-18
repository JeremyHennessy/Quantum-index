let n=0;const ck=x=>{if(!x)throw Error("at "+n);n++};
const fac=k=>{let v=1n;for(let i=2n;i<=k;i++)v*=i;return v};
const pow=(a,b)=>a**BigInt(b);
for(let N=1;N<=12;N++)for(let r=0;r<=16;r++){
 // Convolution of Taylor factors in integer units of 1/2. Each entry represents r! times the coefficient.
 for(const weights of [Array(N).fill(2n),[1n,...Array(N-1).fill(2n),1n]]){
   let c=Array(r+1).fill(0n); c[0]=1n;
   for(const w of weights) c=c.map((_,i)=>c.slice(0,i+1).reduce((s,x,j)=>s+x*fac(BigInt(i))/(fac(BigInt(j))*fac(BigInt(i-j)))*pow(w,i-j),0n));
   ck(c[r]===pow(BigInt(2*N),r));
 }
}
for(let k=0n;k<47n;k++)for(let m=0n;m<57n;m++){
 // Termwise ratio: I_{k+1}/I_1 coefficient after extracting (beta/2)^k;
 // and I_{k+2}/I_{k+1} after extracting beta/2.
 ck(fac(m+k+1n)>=fac(m+1n)*fac(k+1n));
 ck(fac(m+k+2n)>=(k+2n)*fac(m+k+1n));
}
for(let k=1;k<=18;k++)for(let r=0;r<=8;r++){
 let xs=[k];for(let i=0;i<r;i++){xs=xs.flatMap(j=>[j-1,j+1]).filter(j=>j>=0);ck(xs.every(j=>j>=k-i-1));}
 ck(Math.min(...xs)===Math.max((k+r)%2,k-r));
}
console.log(n+" exact consistency checks passed");
