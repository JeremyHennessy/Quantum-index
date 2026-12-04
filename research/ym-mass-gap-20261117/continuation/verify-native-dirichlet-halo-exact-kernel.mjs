// Exact finite two-state ring tests for the Dirichlet identity and anchored exchange.
const N=6, all=Array.from({length:1<<N},(_,i)=>i);
const spin=(x,i)=>(x>>((i+N)%N))&1;
const plus=(m,k,x)=>m.set(k,(m.get(k)||0n)+x);
const assert=x=>{if(!x)throw Error("exact Dirichlet case");counts.assertions++};
const counts={assertions:0,flagCases:0};
for(let s=0;s<10;s++){
 const edge=(i,a,b)=>BigInt(1+(9*s+3*i+5*a+7*b+2*a*b+i*a*b)%17);
 const site=(i,a)=>BigInt(1+(5*s+3*i+13*a+2*i*a)%11);
 const w=x=>Array.from({length:N},(_,i)=>edge(i,spin(x,i),spin(x,i+1))*site(i,spin(x,i))).reduce((a,b)=>a*b,1n);
 const W=all.map(w);
 const ends=x=>x&33;
 // Three overlapping interior windows, all actual terms and both cross edges retained.
 for(const [l,h,p] of [[0,3,1],[1,5,3],[2,5,4]]){
  let mask=0;for(let j=l+1;j<h;j++)mask|=1<<j;
  const f=x=>BigInt((2+s)*(spin(x,p)||0)-3*spin(x,p-1)+7*spin(x,p)*spin(x,h));
  const local=x=>Array.from({length:h-l},(_,j)=>edge(l+j,spin(x,l+j),spin(x,l+j+1))).reduce((a,b)=>a*b,1n)*
    Array.from({length:h-l-1},(_,j)=>site(l+1+j,spin(x,l+1+j))).reduce((a,b)=>a*b,1n);
  const den=new Map(),num=new Map(),endTotal=new Map(),endSum=new Map();
  for(const x of all){const e=x&~mask;plus(den,e,W[x]);plus(num,e,W[x]*f(x));plus(endTotal,ends(x),W[x]);plus(endSum,ends(x),W[x]*f(x));}
  const endHalo=new Map();
  for(const [e,z] of den){
   let d=0n,m=0n;
   for(const x of all)if((x&~mask)===e){const t=local(x);d+=t;m+=t*f(x);}
   assert(m*z===d*num.get(e));
   assert((z*m)%d===0n);
   plus(endHalo,ends(e),z*m/d);
  }
  for(const [e,v] of endSum)assert(v===endHalo.get(e));
 }
 // Two noisy outputs in source support, anchors fixed in replica X.
 const marks=[1,2],anchor=[0,4], src=(1<<1)|(1<<2), anc=1|(1<<4);
 const f=x=>BigInt(2*spin(x,1)+7*spin(x,1)*spin(x,2)-3*spin(x,2));
 const total=new Map(),connected=new Map(),canceled=new Map(),photo=new Map(),photoF=new Map();
 const Z=W.reduce((a,b)=>a+b,0n),M=W.reduce((a,b,x)=>a+b*f(x),0n);
 for(const x of all){plus(photo,x&anc,W[x]);plus(photoF,x&anc,W[x]*f(x));}
 for(const x of all)for(const y of all){
  const sf=all.slice(0,N).reduce((v,i)=>v*site(i,spin(x,i))*site(i,spin(y,i)),1n);
  const inactive=[],active=[];for(let i=0;i<N;i++){
   const a=spin(x,i),b=spin(y,i),c=spin(x,i+1),d=spin(y,i+1);
   const u=edge(i,a,c)*edge(i,b,d),v=edge(i,a,d)*edge(i,b,c),t=u<v?u:v;
   inactive.push(t);active.push(u-t);
  }
  let tot=0n;
  for(const flag of all){
   let z=sf;for(let i=0;i<N;i++)z*=flag>>i&1?active[i]:inactive[i];if(!z)continue;
   counts.flagCases++;tot+=z;let C=src;
   for(let k=0;k<N;k++)for(let j=0;j<N;j++){
    const pair=(1<<j)|(1<<((j+1)%N));if((flag>>j&1)&&(C&pair))C|=pair;
   }
   const delta=z*(f(x)-f(y));
   plus((C&anc)?connected:canceled,x&anc,delta);
  }
  assert(tot===W[x]*W[y]);
  plus(total,x&anc,tot*(f(x)-f(y)));
 }
 for(const [k,v] of total){
   assert((canceled.get(k)||0n)===0n);
   assert((connected.get(k)||0n)===v);
   assert(v===Z*photoF.get(k)-M*photo.get(k));
 }
}
console.log(JSON.stringify(counts));