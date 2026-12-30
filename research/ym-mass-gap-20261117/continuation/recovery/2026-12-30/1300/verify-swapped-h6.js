
let checks=0,cases=0,closures=0;
const ck=x=>{if(!x)throw Error("failed "+checks);checks++};
// General swapped high-B triangular range, after prior third-band feedback
for(let q=11;q<=256;q++)for(let h=0;h<=7;h++){
 const r=q+1,n=8*q+h,E=n-3*r,L=n-5*r;
 for(let j=Math.max(0,q-4);j<=q;j++){
  const D=2*j-2*q-h+7;if(D<=0)continue;
  const f=j-D+1,d=n-j-6*r,m=n-j,Amax=L-2*j+f-1;
  ck(d===f);ck(Amax===j+r+1-2*D);
  let deficit=0;for(let F=f;F<=2*j;F++){let H=j+1-Math.abs(F-j);deficit+=Math.max(0,H-d)}ck(deficit===D*D);
  for(let t=Math.max(0,6-h);t<Math.ceil((q+7-h)/2);t++){
   const La=2*q+1-t+j, Bmin=j+3*r+1,Bmax=E;
   ck(La<=L);ck(Bmax-Bmin+1===d);ck(La+2*r-j-Bmin<=r);
   for(let B of [Bmin,Bmax]){
    const lo=r,hi=La-f+r;
    for(let v of [lo,hi]){let C=v-r,b=m+La-B-v;
      ck(C>=0&&C<=L);ck(b-r>=0&&b-r<=E);ck(b<=n-2*r);ck(b>=r);cases++}
    for(let F of [f,j,2*j]){let k=La-F,v=k+r;ck(v>=lo&&v<=hi);ck(B+r>=j&&n-(B+r)>=j)}
   }
  }
 }
 // h6 j=q final one scalar: two s=1 and second s=2 rows exact rational elimination
 if(h===6){
   let Q=BigInt(q),R=Q+1n;let D1=5n,D2=10n*(5n*Q+6n);
   let c1=Q,c2=(Q+2n)*Q*(Q-1n);
   // l=1,s=1, divided by (q-1)! and times 5
   ck(5n*R*Q === (5n*Q+5n)*c1);
   // l=2,s=1, divided by (q-2)! and multiplied common denominator 2*D1*D2
   const C2=R*Q/2n;
   ck(C2*Q*(Q-1n)*D1*D2 - R*(5n*Q+5n)*(Q-1n)*c1*D2+(5n*Q+5n)*(5n*Q+6n)*c2*D1===0n);
   // l=2,s=2 divided q!, multiplied q*D1*D2
   let numerator=C2*(Q+1n)*Q*D1*D2-R*(5n*Q+4n)*c1*Q*D2+(5n*Q+4n)*(5n*Q+5n)*c2*D1;
   ck(numerator===-4n*R*(6n*Q+5n)*Q*10n);ck(numerator!==0n);closures++;
 }
}
console.log("PASS",checks,"assertions",cases,"swapped range endpoints",closures,"exact h6 closures")
