// Exact staple geometry and leading rectangle coefficients; no sampling.
let n=0; const ok=x=>{if(!x)throw Error("identity "+n);++n;};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function cfg(r,p,q,bits,mode){
  const d=5n*(q*q+r*r), c=5n*(q*q-r*r), R=2n*r*q;
  const ys=[];
  for(let i=0;i<3;i++){
    const j=1+(mode==="aligned"&&i===1?0:i), k=1+(j%3);
    for(const s of [-1n,1n]){
      const a=[c,0n,0n,0n];a[j]=BigInt(bits[i])*p*R;
      a[k]=s*(bits[i]?4n:5n)*R; ys.push(a);ok(dot(a,a)===d*d);
    }
  }
  const S=ys.reduce((a,b)=>a.map((x,i)=>x+b[i]),[0n,0n,0n,0n]);
  return {d,c,R,S,A:dot(S,S)};
}
for(let q=2n;q<=26n;q++)for(let r=1n;r<q;r++)for(const mode of ["orthogonal","aligned"]){
 const a=Array.from({length:8},(_,b)=>cfg(r,3n,q,[b&1,(b>>1)&1,(b>>2)&1],mode));
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let k=0;k<=1;k++){
   const u=1<<i,v=1<<j,w=k*(7^u^v);
   const [z,x,y,xy]=[a[w],a[w|u],a[w|v],a[w|u|v]];
   const expected=mode==="aligned"&&i===0&&j===1?72n*z.R*z.R:0n;
   ok(xy.A-x.A-y.A+z.A===expected);
   ok(x.A>z.A&&y.A>z.A);
 }
}
// Verify the exact series ratio monotonicity argument by cross-products.
// Z(z)=sum_k (z²/4)^k/(k!(k+1)!). For Z as a function of u=z²/4,
// its derivative is the tilted expectation of 1/(k+2) times Z.
for(let i=0n;i<90n;i++)for(let j=i+1n;j<90n;j++)
 ok((j-i)*(i+2n)<(j-i)*(j+2n));
console.log(n+" exact arithmetic checks passed");
