// Independent finite exact check of signed spacetime paths, conditional Haar and adjoint orthogonality.
const ok=(b,s)=>{if(!b)throw Error(s);};
const G=[];
for(let i=0;i<4;i++)for(const z of [-2,2])G.push(Array.from({length:4},(_,k)=>i===k?z:0));
for(let b=0;b<16;b++)G.push(Array.from({length:4},(_,i)=>b>>i&1?1:-1));
const index=new Map(G.map((q,i)=>[q.join(),i]));
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w].map(z=>z/2);
const gi=q=>index.get(q.join());
const T=G.map(a=>G.map(b=>gi(mul(a,b))));
const I=gi([2,0,0,0]), iv=G.map(([a,b,c,d])=>gi([a,-b,-c,-d]));
const rot=(u,w)=>T[T[u][w]][iv[u]];
const coords=[-4,-3,-2,-1,1,2,3,4], base=[0,0,0,0];
const axis=d=>Math.abs(d)-1;
const shift=(x,d,N)=>x.map((a,i)=>i===axis(d)?i===0?a+Math.sign(d):(a+Math.sign(d)+N)%N:a);
const key=(x,d,N)=>{
  if(d<0)return [shift(x,d,N).join()+":"+axis(d),true];
  return [x.join()+":"+axis(d),false];
};
const path=(x,ds,N)=>{const t=[];for(const d of ds){t.push(key(x,d,N));x=shift(x,d,N);}return t;};
const plaq=(x,i,j,N)=>path(x,[i,j,-i,-j],N);
const triple=[];
for(const i of coords)for(const j of coords)for(const k of coords)if(new Set([axis(i),axis(j),axis(k)]).size===3)triple.push([i,j,k]);
ok(triple.length===192,"signed group cosets");
const all=(x,i,j,k,N)=>[plaq(x,i,j,N),plaq(shift(x,k,N),i,j,N),path(x,[k],N)];
const middle=e=>e[0].split(":")[0].split(",")[0]==="0"&&!e[0].endsWith(":0");
const distance=(q,p)=>G[q].slice(1).reduce((s,v,i)=>s+(v-G[p][i+1])**2,0);
const norm=q=>distance(q,I);
let seed=106315;const pick=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>9)%24;};
let orientationCases=0,exactConditionalNodes=0,upperFaceCounts=0;
for(const N of [5,6]){
 const ends=new Map();
 for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++)for(const [i,j,k] of triple){
   const x=[0,a,b,c],PQS=all(x,i,j,k,N);
   const times=PQS.flat().map(([e])=>Number(e.split(",")[0]));
   ok(times.every(t=>t>=-1&&t<=1),"two-step block");
   if(axis(k)===0){
     const y=shift(x,k,N);
     if(i<0)y[axis(i)]=(y[axis(i)]+N-1)%N;
     if(j<0)y[axis(j)]=(y[axis(j)]+N-1)%N;
     const label=y.join()+":"+[axis(i),axis(j)].sort().join();
     ends.set(label,(ends.get(label)||0)+1);
   }
 }
 ok(ends.size===6*N**3,"all endpoints and three spatial planes");
 for(const v of ends.values()){ok(v===8,"signed multiplicity of each endpoint face");upperFaceCounts++;}
}
for(const [i,j,k] of triple){
 const [P,Q,S]=all(base,i,j,k,6);
 const pm=P.find(middle)?.[0],qm=Q.find(middle)?.[0],sp=S[0][0];
 ok(pm,"first plaquette has middle time variable");
 ok(axis(k)===0?!qm:qm&&qm!==pm&&!P.some(e=>e[0]===qm)&&!Q.some(e=>e[0]===pm),"private middle variables");
 ok(sp!==pm&&sp!==qm,"transporter is fixed under private integration");
 for(let test=0;test<5;test++){
   const env=new Map();
   for(const [s] of [...P,...Q,...S])if(!env.has(s))env.set(s,s.endsWith(":0")?I:pick());
   const evalPath=a=>a.reduce((q,[s,back])=>T[q][back?iv[env.get(s)]:env.get(s)],I);
   const end=qm?0:norm(evalPath(Q));
   let total=0;
   for(let p=0;p<24;p++)for(let q=0;q<(qm?24:1);q++){
     env.set(pm,p);if(qm)env.set(qm,q);
     const expected=distance(evalPath(P),rot(evalPath(S),evalPath(Q)));
     total+=expected;exactConditionalNodes++;
   }
   ok(total===(qm?6:3+end)*24*(qm?24:1),"exact conditional moment with endpoints held");
   orientationCases++;
 }
}
const chi=q=>G[q][0]**2-1;
let char=0,char2=0;
for(let k=0;k<24;k++){char+=chi(k);char2+=chi(k)**2;}
ok(char===0&&char2===24,"adjoint mean and normalized norm");
let distinctCross=0;
for(let left=0;left<24;left++)for(let right=0;right<24;right++){
 let s=0;
 for(let k=0;k<24;k++)s+=chi(T[left][T[k][right]])*chi(T[left][right]);
 ok(s===0,"a private edge kills distinct-face adjoint pairing");distinctCross++;
}
console.log(JSON.stringify({orientationCases,exactConditionalNodes,upperFaceCounts,distinctCross}));
