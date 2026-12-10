// Raw two-variable Cartan-layer rank in two fields. No transformed pencil in elimination.
const assert=(x,msg)=>{if(!x)throw Error(JSON.stringify(msg))};
const parity=x=>((x%2)+2)%2;
const b2=x=>x<2?0:x*(x-1)/2,b3=x=>x<3?0:x*(x-1)*(x-2)/6;
const params=(n,K)=>({q:K>>1,k:K-parity(K-n)});
let cutoffCases=0,chainChecks=0,rawColumns=0,rawEntries=0,layerChecks=0,pluckerChecks=0;
function chain(n,K,z,d){
 const {q,k}=params(n,K),r0=Math.max(d,0),r1=Math.max(-d,0),T=q-Math.abs(d),ell=z+Math.abs(d),e=parity(n-ell);
 const s=Math.min(T,(k-e-ell)/2),a=(n+z-Math.abs(d)-e)/2;
 return {q,k,z,d,T,r0,r1,e,s,a,rank:s<0?0:Math.min(T+1,2*s+2)};
}
function lower(n,K){const {q}=params(n,K);return (q+1)**3-(n%2===1&&K%2===0?q+1:0)}
for(let n=29;n<=250;n++)for(let K=0;K<=Math.max(Math.floor(9*n/29),Math.floor((n-4)/3));K++){
 const {q,k}=params(n,K);let total=0;
 for(let z=0;z<=q;z++)for(let d=-q;d<=q;d++){
  const a=chain(n,K,z,d);assert(Number.isInteger(a.s)&&Number.isInteger(a.a)&&a.a>2*q,{n,K,a});
  const boundary=n%2===1&&K%2===0&&z===q&&a.e===1;
  assert(a.rank===a.T+1-(boundary?1:0),{n,K,a,k,boundary});total+=a.rank;chainChecks++;
 }
 assert(total===lower(n,K),{n,K,total,closed:lower(n,K)});cutoffCases++;
}
for(let x=0;x<12;x++)for(let y=0;y<12;y++)for(let t=0;t<12;t++){
 const a=[1n,BigInt(x)],b=[2n,BigInt(y)],c=[3n,BigInt(t)],d=[4n,BigInt(x+y+t+1)];
 const p=(x,y)=>x[0]*y[1]-x[1]*y[0];
 assert(p(a,c)*p(b,d)-p(b,c)*p(a,d)===p(a,b)*p(c,d),{x,y,t});pluckerChecks++;
}
const shapes=[[29,0],[29,8],[29,9],[30,4],[30,5],[31,8],[40,10],[43,12],[48,12],[63,19]];
const cases=[];
for(const P of [1009,1013])for(const [n,K] of shapes){
 const {q}=params(n,K),width=q+1,cap=width**2;
 const mod=x=>(x%P+P)%P,sample=[0,3,11];
 const pow=(b,e)=>{let y=1;b=mod(b);for(;e;e>>=1,b=b*b%P)if(e&1)y=y*b%P;return y};
 const idx=(i,j)=>i*width+j;
 const l=(u,v)=>{const i=u>>1,j=v>>1,a=(u%2===0?1:-1),b=(v%2===0?1:-1);
  return [sample[j]-sample[i],(j===0?b:0)-(i===0?a:0),(j===1?b:0)-(i===1?a:0)]};
 function mul(vec,[w,u,v]){
  const out=new Int32Array(cap);
  for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
   const k=idx(i,j),f=vec[k];if(!f)continue;
   out[k]=mod(out[k]+w*f);
   if(i<q)out[k+width]=mod(out[k+width]+u*f);
   if(j<q)out[k+1]=mod(out[k+1]+v*f);
  }
  return out;
 }
 // Groups: A=(0,2,4); B=(1,3,5). This list expands the four ordinary one-cross matchings.
 const ep=[[[0,2],[1,5],[3,4]],[[1,2],[0,4],[3,5]],
           [[0,3],[1,5],[2,4]],[[1,3],[0,4],[2,5]]];
 let total=0;
 for(let c=0;c<=q;c++){
  const piv=Array(cap).fill(null);let rank=0,pred=0;
  function insert(v){
   for(let i=0;i<cap;i++)if(v[i]){
    if(!piv[i]){const x=pow(v[i],P-2);for(let j=i;j<cap;j++)v[j]=v[j]*x%P;piv[i]=v;rank++;return}
    const z=v[i];for(let j=i;j<cap;j++)v[j]=mod(v[j]-z*piv[i][j])
   }
  }
  for(let d=-q;d<=q;d++){
   const C=chain(n,K,c,d);pred+=C.rank;if(C.s<0)continue;
   for(let t=0;t<=C.s;t++){
    const r=[C.r0+t,C.r1+t,c], o=[0,1,2].map(i=>n-r[i]);
    const vec=new Int32Array(cap);vec[idx(r[0],r[1])]=pow(-2,r[0]+r[1]);
    let f=vec;
    for(const [i,j,k] of [[0,1,2],[0,2,1],[1,2,0]]){
     const m=(o[i]+o[j]-o[k]-C.e)/2;assert(Number.isInteger(m)&&m>=0,{n,K,C,t,m});
     for(let u=0;u<m;u++){
      f=mul(f,l(2*i,2*j));f=mul(f,l(2*i+1,2*j+1));
     }
    }
    if(C.e){
     const sum=new Int32Array(cap);
     for(const matching of ep){
      let a=f;for(const p of matching)a=mul(a,l(...p));
      for(let i=0;i<cap;i++)sum[i]=mod(sum[i]+a[i])
     }
     f=sum;
    }
    const lead=idx(r[0],r[1]);assert(f[lead]!==0,{n,K,C,t,P});
    const ref=new Int32Array(cap);
    for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
     const k=idx(i,j);ref[k]=i%2?mod(-f[k]):f[k];
    }
    insert(f);insert(ref);rawColumns+=2;rawEntries+=2*cap;
   }
  }
  assert(rank===pred,{n,K,c,rank,pred,P});
  total+=rank;layerChecks++;
 }
 assert(total===lower(n,K),{n,K,total,P});
 if(P===1009) {
  const v=3*q-K,one=(q+1)**3-b3(v+2)-parity(K-n)*b2(v+2);
  cases.push({n,K,oneCutCertificate:one,twoCutCertificate:total,netNew:total-one});
 }
}
const summary={cutoffCases,chainChecks,pluckerChecks,layerChecks,rawColumns,rawEntries,cases};
if(typeof console!=="undefined")console.log(JSON.stringify(summary));
