// Standalone finite checks; not interacting spectral numerics or a proof.
const assert=(ok,m)=>{ if(!ok) throw Error(m); };
let laplace=0, parseval=0, soft=0, exterior=0, scale=0;
for(const A of [0.125,0.5,1,2,9,40]) for(const T of [0,0.01,0.2,1,2,7]){
  for(const nu of [0.025,0.2,1,2,9,40,A*(1-1e-9),A,A*(1+1e-9)]){
    const z=(A-nu)*T;
    const i=z===0 ? T*Math.exp(-A*T) :
      (Math.abs(z)<0.1 ? Math.exp(-A*T)*T*Math.expm1(z)/z :
      (Math.exp(-nu*T)-Math.exp(-A*T))/(A-nu));
    const exact=i+Math.exp(-nu*T)/nu;
    const bound=(Math.exp(-A*T/2)+Math.exp(-nu*T/2))/nu;
    assert(exact>=0 && exact<=bound+1e-12,'split bound');
    if(T>0 && A*T+nu*T<35){
      const h=T/500;
      let y=0;
      for(let j=0;j<=500;j++) y+=(j===0||j===500?1:j%2===0?2:4)*Math.exp(-nu*j*h-A*(T-j*h));
      assert(Math.abs(y*h/3-i)<2e-7*(1+i),'independent quadrature');
    }
    laplace++;
  }
}
for(const B of [0.2,1,3,15,100,2000]) for(const m of [0,1,4,24,100,300]){
  for(const A of [.4,2,20]) for(const T of [0,.02,.3,2]){
    const a=(n)=> {
      const nu=2*Math.PI*n/B,z=(A-nu)*T;
      const inner=Math.abs(z)<1e-8 ? T*Math.exp(-A*T)*(1+z/2) :
        (Math.exp(-nu*T)-Math.exp(-A*T))/(A-nu);
      return (inner+Math.exp(-nu*T)/nu)/B;
    };
    let partial=0;
    for(let n=m+1;n<=m+400;n++) partial+=2*a(n)**2;
    const b=(Math.exp(-A*T/2)+Math.exp(-Math.PI*(m+1)*T/B))/(Math.PI*Math.sqrt(m+1));
    assert(Math.sqrt(partial)<=b+1e-14,'Parseval envelope');
    parseval++;
  }
}
for(const B of [.1,1,4,80]) for(const e of [.5,.1,.01,1e-4,1e-8]){
  const p0=1/(1+Math.exp(-B*e));
  assert(p0>=.5,'positive low line');
  const a0=2*Math.tanh(B*e/2)/(B*e);
  for(const n of [1,2,7,19,512]){
    const nu=2*Math.PI*n/B, an=a0*e*e/(e*e+nu*nu);
    assert(an>0 && an<=e*e/(nu*nu)+1e-15,'soft line');

    const complexRe=(p0-(1-p0))*2*e/(e*e+nu*nu);
    if(e>1e-7) assert(Math.abs(B*an-complexRe)<1e-12,'pair orientation');
    soft++;
  }
  if(B*e<1e-3) assert(a0>.9999998,'unpaid zero harmonic');
}
for(const N of [4,5,7,9,11]) for(const J of [.05,.4,1,3]){
  const s=(x,k)=>((x>>k)&1)?1:-1;
  let den=0; const num=Array(N).fill(0);
  for(let x=0;x<2**N;x++){
    let total=0; for(let i=0;i<N;i++) total+=s(x,i)*s(x,(i+1)%N);
    const w=Math.exp(J*total);den+=w;
    for(let r=0;r<N;r++) num[r]+=w*s(x,0)*s(x,r);
  }
  const t=Math.tanh(J);
  for(let r=0;r<N;r++){
    assert(Math.abs(num[r]/den-(t**r+t**(N-r))/(1+t**N))<2e-12,'classical exterior control');
    exterior++;
  }
}
for(const B of [.1,1,4,40,4000]) for(const h of [1/16,1/1024,1e-8]){
  for(const P of [0,2,8]) for(const N of [1,3,7]){
    const T0=.13, n=Math.ceil(B*(P+N)*Math.log(1/h)/(Math.PI*T0));
    const damping=Math.PI*n*T0/B;
    assert(damping+1e-12>=(P+N)*Math.log(1/h),'normalization cutoff');
    scale++;
  }
}
console.log(JSON.stringify({laplace,parseval,soft,exterior,scale,total:laplace+parseval+soft+exterior+scale}));
