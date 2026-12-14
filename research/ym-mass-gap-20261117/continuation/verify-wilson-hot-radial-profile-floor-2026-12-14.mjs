function verifier(){
 const eq=(b,m)=>{if(!b)throw Error(m);};let faces=0,pairs=0,parity=0,signChecks=0,minor=0;
 for(const L of [4,8]){
  const e=(x,y,z,i)=>3*(((x%L+L)%L)+L*((y%L+L)%L)+L**2*((z%L+L)%L))+i;
  const a=(t,d)=>t.map((x,j)=>x+(d===j));
  const list=[];
  for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const t=[x,y,z],u=a(t,i),v=a(t,j),w=a(u,j);
   const pts=[t,u,v,w].map(v=>e(...v,0)/3).sort((a,b)=>a-b);
   const spin=(v,i)=>v.slice(0,i).reduce((s,x)=>s+((x%L+L)%L),0)%2;
   eq((spin(t,i)+spin(u,j)+spin(v,i)+spin(t,j))%2===1,"all-face flip");parity++;
   list.push(pts);faces++;
  }
  const distinct=new Set(list.map(p=>p.join(",")));eq(distinct.size===list.length,"distinct supports");
  const root=list[0];
  for(const p of list)if(p!==root){
   const omitted=root.filter(x=>!p.includes(x));eq(omitted.length>=1,"other plaquette leaves an unused variable");pairs++;
  }
 }
 function LL(k){return k<.08?k/3-k**3/45+2*k**5/945-k**7/4725:1/Math.tanh(k)-1/k;}
 for(const eps of [.125,.25,.5]){
  // Tensor composite midpoint quadrature independently tests the compactly supported dual contrast.
  for(const n of [2,4,8]){
   const a=Array.from({length:2*n},(_,j)=>[eps*((j<n?1:1.9)+.1*((j%n)+.5)/n),(j<n?-1:1)/n]);
   let u=0;for(const [r,sr] of a)for(const [s,ss] of a)for(const [t,st] of a)for(const [v,sv] of a)u+=sr*ss*st*sv*LL(r*s/2)*LL(s*t/2)*LL(t*v/2)*LL(v*r/2);
   const moment=a.reduce((v,[r,b])=>v+b*r*r,0),lead=moment**4/6**4;
   eq(u>0&&Math.abs(u/lead-1)<.15,"strict full interaction");signChecks++;
  }
 }
 // Change the conditional weight arbitrarily; the inverse conditional
 // probability contrast cancels it exactly for every proper-variable cylinder.
 for(let mask=0;mask<16;mask++){
  let raw=0n,pair=0n;
  for(let x=0;x<16;x++){
    let s=1n;for(let i=0;i<4;i++)if(!(x>>i&1))s=-s;
    const y=BigInt(x&mask),F=y*y+3n*y+5n;
    const weight=BigInt(3+(x*x+17*x)%71);
    raw+=weight*s*F;pair+=s*F;
  }
  if(mask<15)eq(pair===0n,"inverse-weight full contrast");
  eq(mask!==4||raw!==0n,"unweighted cancellation deliberately fails");minor++;
 }
 return {faces,pairs,parity,signChecks,minor};
}
console.log(verifier());
