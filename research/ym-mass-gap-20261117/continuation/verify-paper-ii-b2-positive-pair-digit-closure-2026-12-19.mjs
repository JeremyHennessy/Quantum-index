// Node, no dependencies. Exact two-component carry and independent literal cycle checks.
function verify(){
const assert={ok:(x,m)=>{if(!x)throw Error(m)}};
let checks=0;const ok=(x,m)=>{assert.ok(x,m);checks++};
const report=[];
const J=[0,1,2,3,4,5], pairs=L=>L.flatMap((a,i)=>L.slice(i+1).map(b=>[a,b]));
for(const p of [5,7]){
 ok([5,7].includes(p),"unverified prime not admitted");
 const B=2*p+1,X=J.map(i=>B**i),unit=new Map([[0,1]]),m=x=>(x%p+p)%p;
 const set=(z,k,v,M)=>{const w=((z.get(k)||0)+v)%M;w?z.set(k,(w+M)%M):z.delete(k)};
 // Literal repeated multiplication differs from the earlier powered-binomial builder.
 const prod=(f,es,M)=>{for(const [u,v,n] of es)for(let i=0;i<n;i++){
   const z=new Map();for(const [k,a] of f){set(z,k+X[u],a,M);set(z,k+X[v],-a,M);}f=z;
 }return f;};
 const digits=k=>{const out=[];let v=k;
  for(let j=0;j<6;j++){out.push(v%B);v=Math.floor(v/B);}ok(v===0,"degree overflow");
  return out;};
 // Use keyed caching below: indices can approach B^6.
 const digcache=new Map;
 const dd=k=>{let a=digcache.get(k);if(!a){a=digits(k);digcache.set(k,a)}return a};
 const pro=q=>{const z=new Map;for(const [k,v] of q)if(dd(k).filter(i=>i%p!==0).length===2 && m(v))z.set(k,m(v));return z};
 const cp=q=>{const z=new Map;for(const [k,v] of q){const ds=dd(k);if(ds.every(a=>a%p===0))z.set(ds.reduce((u,a,i)=>u+a/p*X[i],0),v);}return z};
 const same=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v);
// Four-coordinate digit automaton, with paired coefficients carried together.
const inv=Array.from({length:p},(_,a)=>Array.from({length:p},(_,b)=>b).find(b=>a*b%p===1)||0);
const L=[0,1,2,3], X4=X.slice(0,4),O=B**4;
const match=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
const power4=(a,b)=>prod(unit,[[0,1,a],[2,3,a],[0,2,b],[1,3,b]],p);
const mult4=Array.from({length:p},(_,a)=>Array.from({length:p},(_,b)=>power4(a,b)));
const digitImage=(coord,a,b)=>{
 const z=new Map;
 for(const [idx,x] of coord)for(const [k,y] of mult4[a][b]){
   const side=idx>=O, u=idx-(side?O:0)+k, ds=dd(u);
   if(ds.slice(0,4).every(j=>j%p===0))set(z,ds.slice(0,4).reduce((w,j,k)=>w+j/p*X4[k],side?O:0),x*y,p);
 }return z;
};
const addBasis=(base,row)=>{
 const r=new Map(row);
 while(r.size){
  let k=Infinity;for(const j of r.keys())if(j<k)k=j;
  const x=r.get(k),b=base.get(k);
  if(!b){base.set(k,new Map([...r].map(([j,y])=>[j,y*inv[x]%p])));return true;}
  for(const [j,y] of b)set(r,j,-x*y,p);
 }return false;
};
const residual=(a,b)=>{
 const ds=L.map(k=>2*p-Number(k===a)-Number(k===b)), seed=[];
 for(const [h,j,f,g] of match){
   const d=(ds[h]+ds[j]-ds[f]-ds[g])/2;
   if(d>0)seed.push([h,j,d]);if(d<0)seed.push([f,g,-d]);
 }
 const z=new Map;
 for(const [k,x] of prod(unit,seed,p)){set(z,k+X4[b],x,p);set(z,O+k+X4[a],x,p);}
 const B0=[new Map,new Map], Q=[];
 const admit=(c,r)=>{if(addBasis(B0[c],r))Q.push([c,r]);};
 const d0=p-(a===b?2:1);
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((x+y)%p===d0)admit(Math.floor((x+y)/p),digitImage(z,x,y));
 for(let pos=0;pos<Q.length;pos++){
   const [c,r]=Q[pos];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((x+y+c)%p===p-1)
     admit(Math.floor((x+y+c)/p),digitImage(r,x,y));
 }
 return {B0,z};
};

const choose=Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>{
 if(j>i)return 0;let v=1;for(let k=1;k<=j;k++)v=v*(i+1-k)*inv[k]%p;return v;
}));
function lucas(a,b){if(b<0||b>a)return 0;let r=1;while(a){r=r*choose[a%p][b%p]%p;a=Math.floor(a/p);b=Math.floor(b/p);}return r;}
function direct(z,a,b,ell,c){
 const out=new Map;
 for(const [idx,coef] of z){
  const side=idx>=O?O:0, E=dd(idx%O).slice(0,4);
  for(let i0=0;i0<=2;i0++)for(let i1=0;i1<=2;i1++)for(let i2=0;i2<=2;i2++){
   const i3=2+2*c-i0-i1-i2;if(i3<0||i3>2)continue;
   const k=[i0,i1,i2,i3].map((w,j)=>w*ell-E[j]);
   if(Math.min(...k)<0||k[0]+k[1]+k[2]+k[3]!==2*(a+b))continue;
   let val=0;
   for(let u=0;u<=a;u++){
     const v=k[0]-u,w=k[1]-a+u,x=k[2]-b+v;
     const f=lucas(a,u)*lucas(b,v)*lucas(b,w)*lucas(a,x);
     val+= (u+v+w+x)%2 ? -f:f;
   }
   set(out,side+i0*X4[0]+i1*X4[1]+i2*X4[2]+i3*X4[3],val*coef,p);
  }
 }
 return out;
}
let pairsChecked=0, coefficients=0;
for(const i of L)for(const j of L){
 const {B0,z}=residual(i,j), r=i===j?2:1;
 ok(String(B0.map(f=>f.size))===(i===j?"0,1":"2,0"),"carry ranks");
 for(const m0 of [1,2,3]){
  const ell=p**m0;
  const digits=m0<3?Array.from({length:ell},(_,i)=>i):[...new Set([0,1,2,p-1,p,ell-3,ell-2,ell-1,Math.floor(ell/2)])];
  for(const a of digits){
   const c=Number(a>ell-r), b=(1+c)*ell-r-a;
   let H=z,aa=a,bb=b;
   for(let m=0;m<m0;m++){H=digitImage(H,aa%p,bb%p);aa=Math.floor(aa/p);bb=Math.floor(bb/p);}
   ok(same(H,direct(z,a,b,ell,c)),"direct cycle coefficients");++pairsChecked;coefficients+=H.size;
   ok(!addBasis(new Map(B0[c]),H),"out of closure");
  }
 }
}
report.push({p,checks,pairsChecked,coefficients});}return report;
}
const checked=verify();
if(JSON.stringify(checked)!=="[{\"p\":5,\"checks\":2098,\"pairsChecked\":624,\"coefficients\":864},{\"p\":7,\"checks\":6250,\"pairsChecked\":1040,\"coefficients\":1280}]")throw Error("unreproduced closure");
console.log(JSON.stringify(checked));
