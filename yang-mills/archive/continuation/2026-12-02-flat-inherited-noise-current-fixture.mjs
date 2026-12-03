// Exact coefficients in one coordinate suffice by the four-axis product formula.
const conv=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);
  for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const up=(a,h)=>{const c=Array(1+h*(a.length-1)).fill(0n);for(let i=0;i<a.length;i++)c[h*i]=a[i];return c;};
const ones=n=>Array(n).fill(1n), sq=a=>a.reduce((s,x)=>s+x*x,0n);
let cases=0;
for(let seed=0;seed<64;seed++){
  const k=1+seed%4;let h=1,digits=[1n],early=[1n],rollMass=1n;
  for(let j=0;j<k;j++){
    const L=3+2*((seed+2*j)%3),J=1+((seed+j)%4);
    if(j+1<k){
      digits=conv(digits,up(ones(L),h));
      for(let q=0;q<J;q++){early=conv(early,up(ones(L),h));rollMass*=BigInt(L);}
      h*=L;continue;
    }
    let a=[1n];for(let q=0;q<J;q++)a=conv(a,ones(L));
    const v=up(a,h),long=conv(ones(h*L),v),trans=conv(digits,v);
    if(digits.length!==h||digits.some(x=>x!==1n))throw Error("mixed radix");
    if(sq(long)!==BigInt(h)*sq(conv(ones(L),a))||sq(trans)!==BigInt(h)*sq(a))
      throw Error("residue classes");
    const diff = [...a,...Array(L).fill(0n)];
    for(let q=0;q<a.length;q++)diff[L+q]-=a[q];
    const lifted=up(diff,h),dPlateau=conv(digits,lifted),dFull=conv(early,lifted);
    if(sq(dPlateau)!==BigInt(h)*sq(diff)||
       sq(dFull)*BigInt(h)**2n>rollMass**2n*sq(dPlateau))
       throw Error("signed shift residue / contraction");
    ++cases;
    const full=conv(early,v),fullLong=conv(ones(h*L),full);
    if(sq(fullLong)>rollMass**2n*sq(long)||sq(full)*BigInt(h)**2n>rollMass**2n*sq(trans))
      throw Error("Young contraction");
    cases+=5;
  }
}
console.log(cases+" exact mixed-radix, signed shift, and norm assertions passed.");
