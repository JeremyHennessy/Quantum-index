// Exact enumeration of a coupled periodic toy law; not a Wilson simulation.
let checks=0, differentContact=0, nonzeroFar=0, distinctMeans=0;
const ok=x=>{if(!x)throw Error("assertion "+checks);++checks};
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let L=4;L<=9;L++)for(let a=2;a<=5;a++)for(let h=1;h<=3;h++){
  const n=1<<L, b=(s,j)=>(s>>((j+L)%L))&1;
  const W=Array.from({length:n},(_,s)=>BigInt(a)**BigInt([...Array(L).keys()].filter(j=>b(s,j)===b(s,j+1)).length)*BigInt(h)**BigInt([...Array(L).keys()].filter(j=>b(s,j)).length));
  const f=(s,j)=>BigInt(b(s,j)?-3:2);
  const Z=W.reduce((x,y)=>x+y,0n);
  const d1=(s,j)=>W[s]+W[s^(1<<j)];
  let D=1n;
  for(const s of W.keys()){const d=d1(s,0);D=(D/gcd(D,d))*d}
  const mul=(s,j)=> (D/d1(s,j))*(W[s]*f(s,j)+W[s^(1<<j)]*f(s^(1<<j),j));
  const gain=(s,j)=>D*f(s,j)-mul(s,j);
  for(let r=0;r<L;r++){
    let ff=0n,pp=0n,rr=0n,fr=0n,rf=0n,uf=0n,up=0n;
    for(const s of W.keys()){
      const w=W[s], p=mul(s,0), q=mul(s,r), e=gain(s,0), g=gain(s,r);
      ff+=w*D*D*f(s,0)*f(s,r);pp+=w*p*q;rr+=w*e*g;
      fr+=w*D*f(s,0)*g;rf+=w*D*f(s,r)*e;uf+=w*D*f(s,0);up+=w*p;
      if(r && r!==1 && r!==L-1){
        const states=[s,s^1,s^(1<<r),s^1^(1<<r)];
        const [w0,w1,w2,w3]=states.map(t=>W[t]);
        ok(w0*w3===w1*w2);
        const j=states.reduce((v,t)=>v+W[t]*f(t,0)*f(t,r),0n);
        // Independently condition both ports at once; compare its product kernel.
        ok(j*D*D===p*q*(w0+w1+w2+w3));
      }
    }
    ok(uf===up);
    if(r===0){ok(ff-pp===rr);if(rr>0n)++differentContact}
    else {ok(fr===0n&&rf===0n);ok(ff-pp===-rr)}
    if(r && r!==1 && r!==L-1){ok(ff===pp&&rr===0n);if(ff*Z!==uf*uf)++nonzeroFar}
    if(r===1 && rr!==0n)++distinctMeans;
  }
}
ok(differentContact===72);ok(nonzeroFar>0);ok(distinctMeans>0);
console.log(JSON.stringify({checks,differentContact,nonzeroFar,adjacentCorrections:distinctMeans}));
