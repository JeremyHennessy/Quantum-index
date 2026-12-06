let exact=0, numeric=0;
const yes=(b)=>{if(!b)throw Error('check failed');};
const check=(b)=>{yes(b);exact++;};
function op(v,adj) {
  const out=new Map();
  for(const [s,c] of v) for(let j=0;j<3;j++) {
    const a=s.split(',').map(Number), n=a[j];
    if(!adj&&n<2) continue;
    a[j]+=adj?2:-2;
    const k=a.join(',');
    out.set(k,(out.get(k)||0n)+c*(adj?1n:BigInt(n*(n-1))));
  }
  return out;
}
for(let i=0;i<20;i++)for(let j=0;j<17;j++)for(let k=0;k<15;k++){
  const s=[i,j,k].join(','),v=new Map([[s,1n]]);
  const X=op(op(v,true),false),Y=op(op(v,false),true);
  for(const t of new Set([...X.keys(),...Y.keys(),s]))
    check((X.get(t)||0n)-(Y.get(t)||0n)===(t===s?BigInt(4*(i+j+k)+6):0n));
}
let v=new Map([['0,0,0',1n]]);
for(let k=0;k<18;k++){
  const X=op(op(v,true),false);
  check(X.size===v.size);
  for(const [s,c] of v) check(X.get(s)===BigInt((2*k+2)*(2*k+3))*c);
  v=op(v,true);
}
for(const g of [2,3,4,8,30,129]) for(const r of [64,128,256,512,1024,2048,4096]) for(const tau of [0.25,0.5,1,2,3]){
  const h=r+1,N=2*Math.ceil(tau*h/2),ks=j=>2*Math.asinh(Math.sqrt(g)*Math.sin(Math.PI*j/(2*h)));
  const k=ks(1),c=2*Math.asinh(Math.sqrt(g));
  const theta=h*k;
  yes(c-1e-12<=theta && theta<=Math.PI*Math.sqrt(g)+1e-12);
  yes(2*ks(2)>3*k);
  const logZ=Array.from({length:r},(_,j)=>-3*Math.log1p(-Math.exp(-N*ks(j+1)))).reduce((a,b)=>a+b,0);
  const logB=3*Math.exp(-tau*c)/(1-Math.exp(-tau*c))**2;
  yes(logZ<=logB+1e-10);
  const kScaled=3*h*h*Math.sinh(k)**2*Math.exp(-N*k);
  yes(kScaled>=3*c*c*Math.exp(-(tau+2/h)*Math.PI*Math.sqrt(g))*(1-1e-12));
  numeric+=4;
}
console.log(JSON.stringify({exact,numeric}));
