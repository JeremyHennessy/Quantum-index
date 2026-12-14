// Run with Node 20+; exact signs, diagonal accounting, and trace-exponent checks.
const check=(b,m)=>{if(!b)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const add=([a,b],[c,d])=>{const g=gcd(a*d+b*c,b*d);return [(a*d+b*c)/g,b*d/g]};
const pow=(a,p)=>a**BigInt(p);
let signs=0,sumChecks=0,indices=0,scalar=0;
for(const m of [2,3,4,8,13,24,48,80]){
 let full=[0n,1n],byDiag=[0n,1n];
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  const x=pow(2n,2*m-2*i),y=pow(2n,2*m-2*j-1);
  const shift=BigInt(2*(j-i)+1), ad=shift<0n?-shift:shift;
  const den=(x-y)*shift;
  check(den>0n&&(x+y)*ad>=den,"phase/Toeplitz dominance");
  full=add(full,[2n,ad]); signs++;
 }
 for(let k=1-m;k<m;k++){
  const abs=Math.abs(2*k+1);
  byDiag=add(byDiag,[BigInt(2*(m-Math.abs(k))),BigInt(abs)]);
 }
 check(full[0]===byDiag[0]&&full[1]===byDiag[1],"diagonal multiplicity");
 let half=[0n,1n];
 for(let k=0;k<=Math.floor(m/2);k++)half=add(half,[1n,BigInt(2*k+1)]);
 check(full[0]*half[1]>=half[0]*full[1]*BigInt(m),"one-sided harmonic bound");
 sumChecks+=2;
}
for(let N=2;N<=120;N+=2){
 for(let k=1;k<=N;k++){
  if(2*k>N){const a=Math.floor(k/2),b=k-a;check(a+b===k&&a>=1&&2*b<=N,"safe integer split");}
  if(k<N) for(let r=1;r<8;r++){
   const num=k*8+r;
   check((8-r)*k+r*(k+1)===num&&2*k*8>=num,"interpolated reciprocal budget");
   indices++;
  }
 }
 for(const e of [2,5,9]){
  const inv=2n**BigInt(e); // at s=1/2, x=(1/inv)^2 and squared word is x/(1+x^N)^2
  const xden=inv*inv,Znum=xden**BigInt(N)+1n,Zden=Znum-1n;
  // |W_A|^2/x = Zden^2/Znum^2, bounded between 1/4 and 1 for x in (0,1).
  check(4n*Zden*Zden>Znum*Znum&&Zden<Znum,"short-leg clock exact numerator/denominator");
  scalar++;
 }
}
console.log(JSON.stringify({signs,sumChecks,indices,scalar}));
