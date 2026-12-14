// Exact geometry and representation checks for the original-period chessboard debit.
const ok=(x,m)=>{if(!x)throw Error(m)};
const qs=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const q=(i)=>qs[i%4].map(x=>i>=4?-x:x);
const mul=([a,b,c,d],[x,y,z,w])=>[
 a*x-b*y-c*z-d*w,a*y+b*x+c*w-d*z,a*z-b*w+c*x+d*y,a*w+b*z-c*y+d*x];
const iv=([a,b,c,d])=>[a,-b,-c,-d], tr=q=>2*q[0];
const prod=(...u)=>u.reduce(mul,qs[0]);
let splits=0, covars=0;
for(let i=0;i<8;i++)for(let j=0;j<8;j++)for(let k=0;k<8;k++){
 const A=q(i),B=q(j),L=[q(k),q((i+j+k)%8)],R=[q((i+3*k)%8),q((2*j+k)%8)];
 const H=L.map((x,i)=>mul(x,iv(R[i])));
 const Cleft=prod(iv(L[0]),A,L[1]),Cright=prod(iv(R[0]),B,R[1]);
 ok(tr(prod(A,H[1],iv(B),iv(H[0])))===tr(prod(Cleft,iv(Cright))),"crossing Gram word");
 splits++;
}
const l=4,M=3,V=l*l*l;
const xyz=i=>[i%l,Math.floor(i/l)%l,Math.floor(i/l/l)];
const id=v=>v[0]+l*v[1]+l*l*v[2];
const nbr=(x,i)=>id(xyz(x).map((a,j)=>j===i?(a+1)%l:a));
const S=(t,x,d)=>q((t*t+3*x+x*x+d+Math.floor(x/3))%8);
const T=(t,x)=>q((3*t+t*t+2*x+Math.floor(x/5))%8);
const G=Array.from({length:M},()=>[]);for(let x=0;x<V;x++){
 G[0][x]=q(0);
 for(let t=1;t<M;t++)G[t][x]=prod(G[t-1][x],T(t-1,x))
}
const Ss=(t,x,d)=>prod(G[t][x],S(t,x,d),iv(G[t][nbr(x,d)]));
const Ts=(t,x)=>prod(G[t][x],T(t,x),iv(G[(t+1)%M][x]));
for(let x=0;x<V;x++){
 for(let t=0;t<M;t++){
  if(t<M-1)ok(tr(Ts(t,x))===2,"time gauge seam");
  for(let d=0;d<3;d++){
   const y=nbr(x,d),j=(t+1)%M;
   ok(tr(prod(S(t,x,d),T(t,y),iv(S(j,x,d)),iv(T(t,x))))===
      tr(prod(Ss(t,x,d),Ts(t,y),iv(Ss(j,x,d)),iv(Ts(t,x)))),"time twist temporal face");
   covars++;
   for(let e=d+1;e<3;e++){
    const y1=nbr(x,e);
    ok(tr(prod(S(t,x,d),S(t,y,e),iv(S(t,y1,d)),iv(S(t,x,e))))===
       tr(prod(Ss(t,x,d),Ss(t,y,e),iv(Ss(t,y1,d)),iv(Ss(t,x,e)))),"time twist spatial face");
    covars++;
   }
  }
 }
}
let tiled=0,wallChecks=0;
for(const L of [8,12,16]){
 const add=(x,i)=>x.map((v,j)=>j===i?(v+1)%L:v),key=x=>x.join(",");
 const cube=(x,b)=>key(x.map(v=>Math.floor(((v-b+L)%L)/2)));
 const N=L**3,maps=[0,1].map(()=>new Map());
 const spins=[x=>(x[0]<L/2),x=>x.every(v=>v<=1),x=>(x[0]+x[1]*7+x[2]*3)%11<4];
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const v=[x,y,z];
  for(let i=0;i<3;i++){
   const w=add(v,i),inds=[0,1].filter(b=>cube(v,b)===cube(w,b));
   ok(inds.length===1,"unique parity cover");
   const b=inds[0],k=cube(v,b);maps[b].set(k,(maps[b].get(k)||0)+1);tiled++;
   for(let j=i+1;j<3;j++){
    const u=add(v,j),p=add(w,j);
    for(const s of spins){
     const walls=[s(v)!==s(w),s(w)!==s(p),s(p)!==s(u),s(u)!==s(v)];
     ok(walls.filter(Boolean).length%2===0,"dual wall closes");wallChecks++;
    }
   }
  }
 }
 for(const m of maps)ok(m.size===N/8&&[...m.values()].every(v=>v===12),"disjoint blocks twelve internal edges each");
}
let tails=0;
for(const N of [64,512,1728,4096])for(const p of [0,1,2,3,3.9]){
 const alpha=(4-p)*N;
 for(const [R,S] of [[0,1],[1,9],[3,3.01]]){
  const a=-(alpha-1)*Math.log1p(R),b=-(alpha-1)*Math.log1p(S);
  const inverseNumerator=-Math.expm1(b-a), logRatio=Math.log(inverseNumerator)-Math.log(alpha-1);
  const check=Math.log1p(-Math.exp(b-a))-Math.log(alpha-1);
  ok(alpha>1&&Math.abs(logRatio-check)<1e-12,"root power integral");tails++;
 }
}
console.log({splits,covars,tiled,wallChecks,tails});
