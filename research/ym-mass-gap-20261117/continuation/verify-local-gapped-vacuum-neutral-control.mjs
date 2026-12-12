// Exhaustive finite checks of the local comparator, independent of its closed spectral formula.
const eq=(a,b,tag)=>{if(Math.abs(a-b)>2e-9*Math.max(1,Math.abs(a),Math.abs(b)))throw Error(tag+': '+a+' != '+b);};
const chk=(a,tag)=>{if(!a)throw Error(tag);};
let configurations=0, marginal=0, probs=0, lines=0, cuts=0, splits=0, near=0;
for (const n of [4,6,7]) for(const B of [0.7,1.8]) for(const J of [0,1.1,6]) {
  const U=1.9,star=.4, zs=1+Math.exp(-B*U), d0=Math.log((1+Math.exp(-2*B*star))/zs)/B,g=d0/5;
  const eps=Array.from({length:n},(_,i)=>[.0003,.01,.04,.07,.1,.2,.38][i]);
  const d=eps.map(e=>Math.log((1+Math.exp(-2*B*e))/zs)/B);
  for(let i=0;i<n;i++){
    chk(d[i]>=d0,'d bound');
    const minEig=(d[i]+eps[i])/2-Math.hypot(eps[i]/2,g);
    chk(minEig>0,'both signed split operators positive'); splits++;
  }
  const eAll=new Float64Array(4**n),gAll=new Float64Array(4**n),mAll=new Float64Array(4**n);
  const cMark=Array.from({length:n},(_,i)=>i%2===0?Math.sqrt(i+1):-.5*Math.sqrt(i+1));
  const norm2=cMark.reduce((a,b)=>a+b*b,0),coeffs=cMark.map(v=>v/Math.sqrt(norm2));
  let total=0, gap=Infinity,vac=0;
  const fs=new Float64Array(2**n), diagonal=new Float64Array(n), C=[0,0,0,0,0,0], data={};
  const mask=2**n-1, bit=(w,i)=>(w>>i)&1;
  const boundary=q=>Array.from({length:n},(_,i)=>bit(q,i)!==bit(q,(i+1)%n)?1:0).reduce((a,b)=>a+b,0);
  for(let k=0;k<eAll.length;k++){
    const q=k&mask, spin=k>>n;let E=J*boundary(q);
    for(let i=0;i<n;i++)E+=bit(q,i)?d[i]+2*eps[i]*bit(spin,i):U*bit(spin,i);
    eAll[k]=E;const weight=Math.exp(-B*E);gAll[k]=weight;total+=weight;fs[q]+=weight;
    if(E===0)vac++;else gap=Math.min(gap,E);
    for(let i=0;i<n;i++)diagonal[i]+=weight*U*(1-bit(q,i))*bit(spin,i);
    if(n===6){
      const [i,j]=[1,4],key=2*bit(q,0)+bit(q,3);
      const x=U*(1-bit(q,i))*bit(spin,i),y=U*(1-bit(q,j))*bit(spin,j);
      const a=data[key]??(data[key]=[0,0,0,0]);a[0]+=weight;a[1]+=weight*x;a[2]+=weight*y;a[3]+=weight*x*y;
      C[0]+=weight*x;C[1]+=weight*y;C[2]+=weight*x*y;
      C[3]+=weight*bit(q,i);C[4]+=weight*bit(q,j);C[5]+=weight*bit(q,i)*bit(q,j);
    }
    configurations++;
  }
  chk(vac===1&&gap>=Math.min(U,d0)-1e-10,'unique uniformly gapped vacuum');
  for(let q=0;q<fs.length;q++){
    eq(fs[q],zs**n*Math.exp(-B*J*boundary(q)),'original flag marginal');
    marginal++;
  }
  const half=Array.from({length:n},(_,i)=>fs.reduce((a,p,q)=>a+(bit(q,i)?p:0),0)/total);
  for(let i=0;i<n;i++){
    eq(half[i],.5,'balanced flag marginal');
    eq(diagonal[i]/total,U*Math.exp(-B*U)/(2*zs),'true absolute signed mean');
    probs+=2;
  }
  const w=new Float64Array(n),wrev=new Float64Array(n);
  for(let k=0;k<eAll.length;k++){
    const q=k&mask, spin=k>>n;
    const visited=new Set();
    for(let i=0;i<n;i++)if(bit(q,i)&&!bit(spin,i)){
      const target=k^(1<<(n+i));chk(!visited.has(target),'forward targets orthogonal');visited.add(target);
      eq(eAll[target]-eAll[k],2*eps[i],'physical Bohr line');
      w[i]+=gAll[k]*4*g*g*coeffs[i]**2/total;
      wrev[i]+=gAll[target]*4*g*g*coeffs[i]**2/total;
    }
  }
  for(let i=0;i<n;i++){
    eq(w[i],2*g*g*coeffs[i]**2/(1+Math.exp(-2*B*eps[i])),'positive-by-site exact weight');
    eq(wrev[i],w[i]*Math.exp(-2*B*eps[i]),'other Gibbs leg of same line');lines+=2;
  }
  if(n===6){
    let exterior=0;
    for(const a of Object.values(data)){
      eq(a[3]/a[0],(a[1]/a[0])*(a[2]/a[0]),'exact conditional split at the two seams');
      exterior+=a[1]*a[2]/a[0]/total;cuts++;
    }
    const means=C[0]*C[1]/(total*total),m=U*Math.exp(-B*U)/zs;
    eq(C[2]/total-means,exterior-means,'entire retained exterior covariance');
    eq(C[2]/total-means,m*m*(C[5]/total-C[3]*C[4]/(total*total)),'actual Ising covariance');cuts+=2;
  }
}
for(const B of [.7,4,100])for(const e of [1e-3,1e-7,1e-14]){
 const width=2*e, q=1/(1+Math.exp(-B*width));
 chk(q>=.5&&width>0&&q*Math.exp(-B*e)>.49,'balanced strictly positive near resonant source');near++;
}
console.log(JSON.stringify({configurations,marginal,probs,lines,cuts,splits,near,total:configurations+marginal+probs+lines+cuts+splits+near}));
