// Independent combinatorial / finite matrix checks. Node >= 18.
let n=0;
const ck=(t,m)=>{if(!t)throw Error(m);n++};
const offs=[];
for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)for(let z=-3;z<=3;z++)if(Math.abs(x)+Math.abs(y)+Math.abs(z)<=3)offs.push([x,y,z]);
ck(offs.length===63,"packing denominator");
for(let a=3;a<=8;a++)for(let b=3;b<=7;b++)for(let c=3;c<=6;c++){
 const D=[a,b,c],K=a*b*c,mod=(x,d)=>(x%d+d)%d;
 const coords=i=>[Math.floor(i/(b*c)),Math.floor(i/c)%b,i%c];
 const id=([x,y,z])=>(x*b+y)*c+z;
 const g=Array.from({length:K},(_,i)=>new Set(offs.map(u=>id(coords(i).map((x,j)=>mod(x+u[j],D[j]))))));
 for(let mode=0;mode<7;mode++){
  const S=[...Array(K).keys()].filter(i=>mode===0||(37*i+mode)%9<mode);
  const remaining=new Set(S),I=[];
  for(const i of S)if(remaining.has(i)){I.push(i);for(const j of g[i])remaining.delete(j);}
  ck(I.length>=Math.ceil(S.length/63),"arbitrary periodic packing");
  for(const i of I)for(const j of I)if(i!==j)ck(!g[i].has(j),"exposed witness separation");
 }
}
// Tensor factor check: oriented left/right actions at nearby vertices commute,
// even with noncommuting input group elements.
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const q=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[-1,0,0,0],[0,-1,0,0],[0,0,-1,0],[0,0,0,-1]];
for(const a of q)for(const b of q)for(const c of q)ck(mul(mul(a,b),c).join()==mul(a,mul(b,c)).join(),"endpoint associativity");
// Weighted generating function, independent enumeration of occupancy states.
for(let M=1;M<=11;M++)for(let j=1;j<=18;j++){
 const p=j/20,t=(j%7+1)/10,w=Array.from({length:M},(_,i)=>(i%5)/4);
 let left=0;
 for(let mask=0;mask<(1<<M);mask++){
  let k=0,y=0;for(let i=0;i<M;i++)if(mask>>i&1){k++;y+=w[i]}
  left+=Math.exp(t*y)*p**k*(1-p)**(M-k);
 }
 const right=w.reduce((a,v)=>a*(1+p*Math.expm1(t*v)),1);
 ck(Math.abs(left-right)<=5e-12*Math.max(1,right),"weighted product identity");
 for(let m=1;m<=M;m++){
  const q0=(m+0.1)/(M+0.2);if(q0<=p)continue;
  const u=Math.log(q0*(1-p)/(p*(1-q0)));
  const D=q0*Math.log(q0/p)+(1-q0)*Math.log((1-q0)/(1-p));
  ck(Math.abs(Math.log1p(p*Math.expm1(u))-u*q0+D)<2e-13,"entropy Chernoff formula");
 }
}
console.log(n);
