// Exact modular arithmetic and integer margins. Run with node; no dependencies.
'use strict';
const need=(condition,context)=>{if(!condition)throw Error(context);};
let grades=0, omitted=Array(5).fill(0), extensions=0, fusion=0, shifts=0;
for(let q=1;q<=48;q++)for(let n=8*q;n<8*q+8;n++)for(let d=0;d<=q;d++)for(let e=0;e<=q;e++){
  const A=q+1-d,s=q+1,B=s-e,m=n-q,P=m+d,Q=m+e,t=q-e,E=n+1-A-2*s-B;
  const analytic=n>=Math.max(7*q+6-2*d,6*q+Math.max(d,e)+4);
  if(!analytic&&q<=5)omitted[q-1]++;
  const E0=E>Math.max(q+d,q+e,2*q-e);
  const raising=n-2*s-B>=q+d+2*A&&n-s-B>=q-d+2*s;
  const centered=q+d+2*A<P && (s-1)<Q;
  let supports=true;
  for(let j=d;j<=q;j++){
    const T=n+j+e,k=2*j;
    const ok=2*s-2<T-k&&2*Q>T&&j-e<=s+B&&j-e<=t;
    supports&&=ok;
    // The only intersections of the two corners.
    if((q<=8||j===d||j===q)&&(analytic||q>=3)){
      for(let X of [0,s-1,s,Q-1,Q,n]) for(let Y of [0,s-1,s,Q-1,Q,n]){
        const Z=T-X-Y;
        need(!(Z>=0&&Z<=k&&(X<s||Y>=Q)&&(X>=Q||Y<s)),'corner overlap');
      }
      fusion++;
    }
  }
  let last=true;
  for(let u=1;u<=t;u++) {
    last&&=n<2*m-B && n+2*e+q-d+2*u<2*Q-s;
    if(analytic||q>=3) shifts++;
  }
  if(analytic||q>=3)need(E0&&raising&&centered&&supports&&last,'actual noncentral gate');
  else if(E0&&raising&&centered&&supports&&last)extensions++;
  grades++;
}
need(String(omitted)==='16,24,21,10,6','analytic exceptions');
let pivots=0, jets=0, residues=0, splitPoles=0;
for(const prime of [65521,65519]){
 const M=x=>((x%prime)+prime)%prime;
 function pow(x,n){let z=1;while(n){if(n%2)z=M(z*x);x=M(x*x);n=Math.floor(n/2);}return z;}
 const inv=x=>{need(M(x)!==0,'inverse zero');return pow(M(x),prime-2);};
 const fac=[1];for(let i=1;i<=160;i++)fac.push(M(fac.at(-1)*i));
 const C=(n,k)=>k<0||k>n?0:M(M(fac[n]*inv(fac[k]))*inv(fac[n-k]));
 const zero=n=>Array(n).fill(0);
 const eye=(n,k)=>zero(n).map((_,i)=>i===k?1:0);
 function reduce(sq, target) {
   const a=sq.map((r,i)=>r.concat(target[i]));
   let determinant=1;
   for(let i=0;i<sq.length;i++){
    const j=a.findIndex((r,j)=>j>=i&&r[i]!==0);
    if(j<0)return {determinant:0};
    if(j!==i){[a[i],a[j]]=[a[j],a[i]];determinant=M(-determinant);}
    determinant=M(determinant*a[i][i]);
    const u=inv(a[i][i]);a[i]=a[i].map(v=>M(v*u));
    for(let j=0;j<sq.length;j++)if(j!==i){
      const f=a[j][i];a[j]=a[j].map((v,k)=>M(v-f*a[i][k]));
    }
   }
   return {determinant,solution:a.map(r=>r.at(-1))};
 }
 const range=n=>Array.from({length:n},(_,i)=>i);
 for(let n=4;n<=42;n++)for(let s=1;s<=5;s++)for(let B=1;B<=5;B++){
  const r=s+B;if(r+2>n+1)continue;
  const J=(j,k)=>M((-1)**(j-k)*C(n-k,j-k));
  const square=range(B).map(j=>range(B).map(k=>J(s+j,k)));
  let formula=1;
  for(let j=0;j<B;j++){
   const v=s+j;
   formula=M(formula*M(M(fac[n-j]*inv(fac[n-v]))*inv(fac[v])));
   for(let k=0;k<j;k++)formula=M(formula*(j-k));
  }
  formula=M(formula*(-1)**(s*B));
  need(reduce(square,zero(B)).determinant===formula&&formula!==0,'falling polynomial determinant');
  pivots++;
  for(let i=s;i<r;i++){
   const x=reduce(square,eye(B,i-s)).solution;
   for(let l=0;l<=n;l++){
    const a=x.reduce((v,c,k)=>M(v+c*J(l,k)),0);
    // Subtract the fixed block before dividing t^i. No t^-power remains.
    if(l<s) continue;
    if(l<r)need(a===(l===i?1:0),'merged jet pivot');
    need(a===0||l>=i,'regular normalized merger');
   }
   jets++;
  }
  const residue=range(r+2).map(j=>[...eye(r,j), M((-2)**(j%2)*pow(2,j-j%2)*C(n,j)),M((-1)**j*pow(4,j)*C(n,j))]);
  need(reduce(residue,zero(r+2)).determinant!==0,'unaffected jets at distinct points');
  residues++;
  if(s===1&&B===1) {
   // e_1 modulo t, obtained from a moving column with coefficient -1/(nt).
   const x=reduce(square,[1]).solution[0];
   need(x===M(-inv(n))&&x!==0,'split pole negative control');
   splitPoles++;
  }
 }
}
console.log(JSON.stringify({grades,omitted,extensions,fusion,shifts,pivots,jets,residues,splitPoles}));
