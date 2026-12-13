// Exact structural and finite thermal checks; node file.mjs. Not a lattice gap proof.
const assert=(x,s)=>{if(!x)throw Error(s)};
let rep=0;
function mult(a,b){
  const map=new Map([[0,1n]]);
  for(const n of [a,a,b,b]){
    const z=new Map();
    for(const [w,v] of map)for(let j=-n;j<=n;j+=2)z.set(w+j,(z.get(w+j)||0n)+v);
    map.clear();for(const [w,v] of z)map.set(w,v);
  }
  return (map.get(0)||0n)-(map.get(2)||0n);
}
for(let j=0;j<=20;j++)for(let k=0;k<=20;k++){
  assert(mult(j,k)===BigInt(1+Math.min(j,k)),"Gauss multiplicity");rep++;
}
const C=j=>4*j*(j+2);
const frac=[1,2,3,9];let thermal=0;const checks=[];
for(const r of frac){
  const a=Array.from({length:15},(_,j)=>Math.exp(-C(j)*r/64));
  const b=Array.from({length:15},(_,k)=>Math.exp(-C(k)*(r+1)/64));
  let z=0,x=0,y=0,xy=0,Z=0;
  for(let j=0;j<15;j++)for(let k=0;k<15;k++){
    const w=Number(mult(j,k))*a[j]*b[k];z+=w;x+=w*C(j);y+=w*C(k);xy+=w*C(j)*C(k);
  }
  const packs=[];
  for(let l=0;l<15;l++){
    let A=0,B=0,U=0,V=0;
    for(let j=l;j<15;j++) {A+=a[j];B+=b[j];U+=a[j]*C(j);V+=b[j]*C(j);}
    Z+=A*B;packs.push([A*B,U/A,V/B]);
  }
  let cov=0;
  for(const [w,u,v] of packs)for(const [s,l,m] of packs)cov+=w*s*(u-l)*(v-m)/(2*Z*Z);
  const direct=xy/z-x*y/(z*z);
  assert(Math.abs(Z-z)<1e-12 && cov>0 && Math.abs(direct-cov)<1e-9,"joint seam mixture");
  checks.push({inversePeriodIndex:r,covariance:cov});thermal++;
}
let pairs=0, positive=0, staticInterferences=0;const examples=[];
for(let fixture=0;fixture<7;fixture++){
 const dims=[3,2,3], states=[];
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let k=0;k<3;k++){
   if((i+2*j+k+fixture)%5!==0)states.push([i,j,k]);
 }
 // Degenerate local energies but independent label selection rules.
 const energy=(l,v)=>[0,fixture%2,(l+1)*(fixture%3+1)][v];
 const w=u=>u.reduce((s,n,i)=>s+energy(i,n),0);
 const marque=(i,a,b)=>a.every((v,l)=>i===l||v===b[l])?(1+i+a[i]+b[i])/7:0;
 let sum=0,row=0;
 for(const a of states)for(const b of states){
    const m=dims.map((_,i)=>marque(i,a,b));
    const oe=w(b)-w(a); pairs++;
    if(oe>0){
       assert(m.filter(x=>x!==0).length<=1,"positive-sector orthogonality");
       const q=Math.exp(-(w(a)+w(b))/7);
       sum+=q*m.reduce((x,y)=>x+y,0)**2;row+=q*m.reduce((x,y)=>x+y*y,0);positive++;
    }
    if(oe===0&&m.filter(x=>x!==0).length>1)staticInterferences++;
 }
 assert(Math.abs(sum-row)<1e-12,"balanced spectral Pythagoras");examples.push(sum);
}
let tail=0;
for(let D=1;D<=8;D++)for(const C0 of [2,3,5,11])for(const k of [1024,2048,8192]){
 const x=1/k;
 const eta=Math.min(1/(512*Math.PI),Math.log(8)/(16*D*(1+Math.log(C0))));
 const a=Math.floor(eta/x),m=Math.floor(1/(4*D*x));
 if(a>0){assert(a*Math.log(C0)-(m+1)*Math.log(8)<=-Math.log(8)/(8*D*x),"local tail");tail++;}
}
console.log(JSON.stringify({rep,thermal,pairs,positive,staticInterferences,tail,checks,examples}));
