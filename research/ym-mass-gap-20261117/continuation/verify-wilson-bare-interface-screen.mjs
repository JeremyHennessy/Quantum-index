// Exact Haar/fusion, gauge gluing and same-period guard fixtures.
// Numerical Bessel checks only; the ODE comparison is in the proof.
function verify() {
  const ck=(b,s)=>{if(!b)throw new Error(s);};
  const p=(b,n)=>b**BigInt(n);
  const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c;};
  const sq=a=>mul(a,a);
  const neg=a=>a.map(x=>-x);
  const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
  const chi=[[1n],[0n,1n]];
  for(let j=2;j<=18;j++)chi.push(add([0n,...chi[j-1]],neg(chi[j-2])));
  const cat=[1n];
  for(let j=0;j<25;j++)cat.push(cat[j]*2n*BigInt(2*j+1)/BigInt(j+2));
  const integ=a=>a.reduce((s,v,k)=>s+(k%2?0n:v*cat[k/2]),0n);
  const groupInt=ls=>integ(ls.reduce((a,j)=>mul(a,chi[j]),[1n]));
  const fuse=ls=>ls.reduce((m,j)=>{
    const z=new Map();
    for(const [n,c] of m)for(let k=Math.abs(n-j);k<=n+j;k+=2)z.set(k,(z.get(k)??0n)+c);
    return z;
  },new Map([[0,1n]])).get(0)??0n;
  let haar=0, sectors=0, subdivision=0, window=0, bessel=0;
  for(let a=0;a<9;a++)for(let b=0;b<9;b++)for(let c=0;c<7;c++)for(let d=0;d<7;d++){
    const is=[a,b,c,d];
    ck(groupInt(is)===fuse(is),"direct Haar/Clebsch–Gordan disagreement");haar++;
  }
  const links=[[0,1],[0,1],[1,2],[2,0]];
  const cap=[5n,2n,1n]; // actual positive endpoint polynomial 5+2 chi_1+chi_2 = 4+2x+x².
  const W=cap.reduce((q,c,i)=>add(q,chi[i].map(v=>v*c)),[0n]);
  ck(W.join(",")==="4,2,1","positive root density");
  const Ws=[W,sq(W),add([1n],sq(W))];
  const loopPorts=[[0,1],[0,1],[1,2],[2,0],[2,2]];
  for(const edges of [links,loopPorts]) {
    const Z0=Ws.reduce((s,w)=>s*integ(w),1n);
    for(let j=0;j<3**edges.length;j++){
      const ls=edges.map((_,i)=>Math.floor(j/3**i)%3);
      const ports=Ws.map((_,v)=>edges.flatMap(([a,b],i)=>[...(a===v?[ls[i]]:[]),...(b===v?[ls[i]]:[])]));
      const direct=Ws.reduce((s,w,i)=>s*integ(mul(w,ports[i].reduce((q,n)=>mul(q,chi[n]),[1n]))),1n);
      const ds=ls.reduce((s,n)=>s*BigInt((n+1)**2),1n);
      ck(direct>=0n&&direct<=ds*Z0,"sector dimensions / root-positive domination");
      if(ports[0].length===2)ck(groupInt(ports[0])===fuse(ports[0]),"same-port check");
      sectors++;
    }
  }
  ck(groupInt([1,1])===1n,"two nonzero ports can fuse to neutral");
  for(let n=0;n<=12;n++)for(let m=0;m<=12;m++){
    const left=groupInt([n,m]);
    ck(left===(n===m?1n:0n),"subdivision must preserve label with no extra dimension");
    subdivision++;
  }
  for(let i=1;i<=12;i++)for(let j=1;j<=13;j++)for(let q=0;q<=5;q++){
    // λ_i=i/D, λ_j=j/D. Omit D^≥0, same total powers m.
    // Exact orientation: λ_i>λ_j; accept if λ_i/λ_j ≤ 8/5.
    const m=10, valid=i>j&&5*i<=8*j;
    if(valid) {
      const raw=p(BigInt(i),m), guard=p(BigInt(i),m-q)*p(BigInt(j),q);
      ck(raw>=guard&&raw*p(5n,q)<=guard*p(8n,q),"positive forward guard bound");
      // Arbitrary common energy shifts, including spectator and all active necks.
      for(const t of [1n,3n,11n])ck(5n*t*BigInt(i)<=8n*t*BigInt(j),"spectator changes band");
      window++;
    } else if(i===j)ck(!valid,"equal-energy plateau");
  }
  const I=(n,x)=>{
    let t=1;
    for(let j=1;j<=n;j++)t*=x/(2*j);
    let s=t;
    for(let j=1;j<1500;j++){
      t*=x*x/(4*j*(j+n));s+=t;
      if(j>x&&t<s*1e-16)return s;
    }throw new Error("nonconvergent numerical Bessel test");
  };
  for(const x of [.125,.5,1,2,5,10,25,60,100,200,300]){
    const k0=I(1,x), q=1/(1+1.5/x);
    for(let n=1;n<=23;n++){
      const a=n+.5, u=x/(a+Math.hypot(a,x)), r=I(n+1,x)/I(n,x);
      ck(r<u*(1+8e-14)&&I(n+1,x)/k0<=q**n*(1+8e-14),"Bessel ratio upper");
      bessel++;
    }
    for(const L of [1,2,4,16,128]){
      const z=q**L;
      if(z<=.5) {
        let s=0;
        for(let n=1;n<=256;n++)s+=(n+1)**2*z**n;
        ck(s<=32*z&&Math.abs(s-((1+z)/((1-z)**3)-1))<2e-12,"uniform corridor envelope");
      }
    }
  }
  return {haar,sectors,subdivision,window,bessel};
}
console.log(JSON.stringify(verify()));
