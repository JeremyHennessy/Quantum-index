// Independent finite checks for the conditional Wilson cross-section argument.
// node verify-wilson-cross-section-haar.mjs
function insist(ok, why) { if (!ok) throw new Error(why); }
const counts = { faces: 0, projections: 0, color: 0, exact_ribbon: 0, projected_ribbon: 0, frequency: 0, coupled: 0, riesz: 0 };
const mod = (x,n) => (x+n)%n;
const mul = (p,q) => {
  const [a,b,c,d]=p, [e,f,g,h]=q;
  return [a*e-b*f-c*g-d*h, a*f+b*e+c*h-d*g, a*g-b*h+c*e+d*f, a*h+b*g-c*f+d*e];
};
const conj = p => [p[0],-p[1],-p[2],-p[3]];
const Q = Array.from({length:8}, (_,i)=>Array.from({length:4},(_,j)=>j===(i>>1)?(i&1?-1:1):0));
const W = (a,x,b,y) => mul(mul(mul(a,x),b),conj(y))[0];
for (const a of Q) for (const ap of Q) for (const b of Q) for (const bp of Q) {
  const E = (ap,bp) => Q.reduce((sum,x)=>sum+Q.reduce((s,y)=>s+W(a,x,b,y)*W(ap,x,bp,y),0),0);
  const ya=mul(conj(ap),a)[0], yb=mul(b,conj(bp))[0];
  const ab=E(ap,bp), lb=E(a,bp), ar=E(ap,b), lr=E(a,b);
  insist(ab===16*ya*yb,"quartic direct double Haar");
  insist(lb===16*yb&&ar===16*ya&&lr===16,"three other exact anchors");
  for(const ma of [-1,0,1]) for(const mb of [-1,0,1]) {
    insist(ab-ma*lb-mb*ar+ma*mb*lr===16*(ya-ma)*(yb-mb),"double centering identity");
    counts.projected_ribbon++;
  }
  counts.exact_ribbon++;
}
for (let i=0;i<4;i++) for(let j=0;j<4;j++) {
  insist(Q.reduce((s,u)=>s+u[i]*u[j],0)===(i===j?2:0),"quaternion second-moment cubature");
  counts.riesz++;
}
for(const shape of [[3,3,3,3],[4,3,5,6],[6,4,6,4],[5,5,4,5],[3,7,5,4]]) {
  const sites=Array.from({length:shape.reduce((a,b)=>a*b)},(_,k)=>shape.map(n=>{const r=k%n;k=Math.floor(k/n);return r;}));
  const inc=(u,d)=>u.map((x,i)=>i===d?mod(x+1,shape[i]):x);
  const cv=(x,n)=> n%2 && x===n-1 ? 2 : x%2;
  for(let mu=0;mu<4;mu++){
    const even=shape.every((n,i)=>i===mu||n%2===0);
    const c=u=>u.reduce((s,x,i)=>s+(i===mu?0:cv(x,shape[i])),0)%(even?2:3);
    for (const u of sites) {
      for(let d=0;d<4;d++) if(d!==mu) {
        insist(c(u)!==c(inc(u,d)),"proper periodic transverse color"); counts.color++;
      }
      for(let d=0;d<4;d++) for(let e=d+1;e<4;e++){
        const arrows = [[u,d],[inc(u,d),e],[inc(u,e),d],[u,e]];
        for(let mask=0;mask<2;mask++) {
          const ons=arrows.filter(([v,j])=>j===mu&&v[mu]<shape[mu]-1&&(!mask||(v[(mu+1)%4]+v[(mu+2)%4])%3!==1));
          if(ons.length>1) {
            insist(ons.length===2&&ons[0][0][mu]===ons[1][0][mu],"no face spans active columns");
            insist(c(ons[0][0])!==c(ons[1][0]),"no face shares same active color");
          }
          counts.projections++;
        }
        counts.faces++;
      }
    }
  }
}
// Finite comparison with genuinely dependent neighboring coordinates. A weight of two per
// satisfied signed-field or pair constraint is the binary analogue of a compact exponential bond.
const cyc=[[0,1],[1,2],[2,3],[3,4],[4,0]], cl=[0,1,0,1,2];
const has=(x,i)=>(x>>i)&1, sign=(x,i)=>1-2*has(x,i);
const select=(max,color)=>cl.reduce((m,c,i)=>c===color?m|(1<<i):m,0)&max;
const pop=t=>t===0?0:(t&1)+pop(t>>1);
const powers=(b,n)=>BigInt(b)**BigInt(n);
const zero=0n;
for(let params=0;params<1024;params++){
  const weight=x=>powers(2,cl.reduce((s,_,i)=>s+(has(x,i)===has(params,i)?1:0),0)+cyc.reduce((s,[i,j],k)=>s+((has(x,i)^has(x,j))===has(params,k+5)?1:0),0));
  const weights=Array.from({length:32},(_,i)=>weight(i));
  const z=weights.reduce((a,b)=>a+b);
  for(let c=0;c<3;c++) {
    const mask=select(31,c);
    for(let exterior=0;exterior<32;exterior++) if((exterior&mask)===0) {
      const active=cl.flatMap((col,i)=>col===c?[i]:[]);
      const b=weights[exterior];
      for(let flags=0;flags<1<<active.length;flags++){
        let x=exterior, p=1n, k=0;
        for(let j=0;j<active.length;j++) if(has(flags,j)){const m=1<<active[j];x|=m;p*=weights[exterior|m];k++;}
        if(k) insist(weights[x]*b**BigInt(k-1)===p,"exact independence within one color only");
        counts.coupled++;
      }
    }
  }
  // Conditional odds are <=8: each active bit participates in its field and two pair prices.
  for(let subset=1;subset<32;subset++){
    const k=Math.max(...[0,1,2].map(c=>pop(select(subset,c))));
    const value=weights.reduce((a,w,i)=>a+BigInt(pop(i&subset)%2===0?1:-1)*w,zero);
    const abs=value<zero?-value:value;
    insist(abs*powers(9,k)<=z*powers(7,k),"uniform coupled-column characteristic bound");
    counts.frequency++;
  }
  if(params===31) {
    const m0=weights.reduce((a,w,i)=>a+BigInt(sign(i,0))*w,zero);
    const m1=weights.reduce((a,w,i)=>a+BigInt(sign(i,1))*w,zero);
    const m01=weights.reduce((a,w,i)=>a+BigInt(sign(i,0)*sign(i,1))*w,zero);
    insist(m01*z!==m0*m1,"real dependence within column");
  }
}
for (let k=2;k<=120;k++) {
  const q=1/k;
  const s=Array.from({length:128},(_,i)=>(i+1)**2*q**i).reduce((a,b)=>a+b);
  insist(Math.abs(s-(1+q)/(1-q)**3)<1e-13,"dimension-square inversion bound");
  counts.riesz++;
}
console.log(JSON.stringify(counts));
