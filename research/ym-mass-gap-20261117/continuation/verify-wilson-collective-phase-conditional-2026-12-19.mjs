// Exact stencil and quaternion geometry checks for the compact Wilson phase-label comparison.
let checks=0;
const check=(b,m)=>{++checks;if(!b)throw Error(m)};
const cyclic=(i,N)=>(i+N)%N;
const dist=(i,j,N)=>Math.min(Math.abs(i-j),N-Math.abs(i-j));
const indep=(all,N)=>{
 const r=new Set;for(const i of all)if(!r.has(cyclic(i-1,N))&&!r.has(cyclic(i+1,N)))r.add(i);
 check(3*r.size>=all.length,"degree-two independent-set count");
 return r;
};
for(let N=14;N<=420;N+=7){
 const range=Array.from({length:N},(_,i)=>i);
 const A=range.filter(i=>16*dist(i,0,N)<=N),B=range.filter(i=>4*Math.abs(4*i-N)<=N);
 check(16*A.length>=N&&16*B.length>=N,"both arcs have density");
 for(const i of A)for(const j of B){
  const d=dist(i,j,N);
  check(8*d>=N&&8*d<=3*N&&d>=2,"two-sector angle and no shared temporal plaquette");
 }
 const a=indep(A,N),b=indep(B,N);
 for(let Z=3;Z<=40;Z++){
  const iz=indep(Array.from({length:Z},(_,i)=>i),Z);
  const S=new Set();for(const t of [...a,...b])for(const z of iz)S.add(t*Z+z);
  check(144*a.size*iz.size>=N*Z&&144*b.size*iz.size>=N*Z,"stencil floor per sector");
  for(const k of S){
   const t=Math.floor(k/Z),z=k%Z;
   for(const e of [-1,1]){
    check(!S.has(cyclic(t+e,N)*Z+z),"temporal edge clash");
    check(!S.has(t*Z+cyclic(z+e,Z)),"tangential edge clash");
   }
  }
 }
}
// Independent rational direction fixtures inside the two wedges.
for(let a=1;a<=30;a++)for(let b=-a;b<=a;b++)if(5*Math.abs(b)<=2*a){
 for(let c=1;c<=30;c++)for(let d=-c;d<=c;d++)if(5*Math.abs(d)<=2*c)
  check(2*(a*d+b*c)**2<=(a*a+b*b)*(c*c+d*d),"rank-two covariance determinant");
}
// Rational unit quaternions (all share denominator 5).
const dirs=[];
for(let t=0;t<4;t++)for(let u=0;u<4;u++)if(t!==u)for(const s of [-1,1])for(const r of [-1,1]){
 const x=Array(4).fill(0);x[t]=3*s;x[u]=4*r;dirs.push(x);
}
const dot=(x,y)=>x.reduce((n,a,i)=>n+a*y[i],0), sq=x=>dot(x,x);
for(const q of dirs)for(const a of dirs)for(const b of dirs){
 const s=a.map((v,i)=>v+b[i]),d1=25-dot(q,a),d2=25-dot(q,b);
 check(sq(s)*25>=dot(s,q)**2,"staple magnitude inference");
 check(sq(s.map((v,i)=>v-2*q[i]))<=4*(d1+d2),"good-staple chord estimate");
}
const result={checks};
if(result.checks!==3006159)throw Error("verification count");
console.log(JSON.stringify(result));
