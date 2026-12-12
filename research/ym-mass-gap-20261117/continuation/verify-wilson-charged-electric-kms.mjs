// Charged-to-physical Schatten controls and paired temporal endpoint identity.
const ok=(x,msg)=>{if(!x)throw Error(msg);};
const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(f(i,j))));
const trans=A=>A.map((_,i)=>A.map(r=>r[i]));
const mul=(A,B)=>mat(A.length,(i,j)=>A[i].reduce((s,x,k)=>s+x*B[k][j],0n));
const plus=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const neg=A=>A.map(r=>r.map(x=>-x));
const sub=(A,B)=>plus(A,neg(B));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0n);
const id=n=>mat(n,(i,j)=>i===j?1:0);
const pow=(A,k)=>{let Q=id(A.length);while(k--)Q=mul(Q,A);return Q;};
const bracket=(A,B)=>sub(mul(A,B),mul(B,A));
const flat=A=>A.flat();
const equality=(A,B)=>flat(sub(A,B)).every(v=>v===0n);
const G=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const compose=(g,h)=>h.map(x=>g[x]);
const idx=g=>G.findIndex(x=>String(g)===String(x));
const inv=g=>{const h=[];g.forEach((k,j)=>h[k]=j);return h;};
const cls=g=>g.every((x,i)=>x===i)?0:g.some((x,i)=>x===i)?1:2;
const dim=[1n,1n,2n], chars=[[1n,1n,1n],[1n,-1n,1n],[2n,0n,-1n]];
const P=dim.map((d,t)=>mat(6,(i,j)=>d*chars[t][cls(compose(G[i],inv(G[j])))]));
const scale=(A,k)=>A.map(r=>r.map(x=>x*k));
for(let t=0;t<3;t++)for(let s=0;s<3;s++)ok(equality(mul(P[t],P[s]),scale(P[t],t===s?6n:0n)),"character idempotents");
let chargeTraces=0,chargedSchatten=0,physicalVersusFull=0;
for(let scale0=0;scale0<8;scale0++){
 const L=mat(6,(i,j)=>[20+scale0,1+scale0%2,2+scale0%2][cls(compose(G[i],inv(G[j])))]); 
 for(const n of [2,4,6,8]){
  const phys6=tr(mul(P[0],pow(L,n)));
  for(let r=0;r<3;r++){
    ok(tr(mul(P[r],pow(L,n)))<=dim[r]**2n*phys6,"charged trace physical normalization");chargeTraces++;
    if(r===2&&tr(pow(L,n))*6n>phys6)physicalVersusFull++;
  }
  for(let seed=0;seed<10;seed++){const B=mat(6,(i,j)=>L[i][j]*BigInt((17*seed+3*i+5*j+seed*i*j)%3-1));
    for(let r=0;r<3;r++)for(let s=0;s<3;s++){
     const X=mul(mul(P[r],B),P[s]), lhs=tr(pow(mul(trans(X),X),n/2));
     const rhs=(dim[r]*dim[s])**BigInt(n)*6n**BigInt(2*n-1)*phys6;
     ok(lhs<=rhs,"charged Schatten domination");chargedSchatten++;
    }
  }
 }
}
let correlated=0,edgeKernel=0,readback=0;
for(let seed=0;seed<208;seed++){
 const q=Array.from({length:4},(_,k)=>Array.from({length:8},(_,i)=>i%4===k?(i<4?1n:-1n):0n));
 const Q=q.map(row=>mat(8,(i,j)=>i===j?row[i]:0n));
 const Phi=L=>Q.reduce((v,A)=>plus(v,mul(mul(A,L),A)),mat(8,()=>0));
 ok(equality(Q.reduce((v,x)=>plus(v,mul(x,x)),mat(8,()=>0)),id(8)),"quaternion norm");
 const T=mat(8,(i,j)=>15+(seed+i+j+i*j)%13);
 const W=mat(8,(i,j)=>(seed+5*i+7*j+(seed%5)*i*j)%9-4);
 const J=sub(T,Phi(T));
 const want=mat(8,(i,j)=>T[i][j]*(1n-q.reduce((s,v)=>s+v[i]*v[j],0n)));
 ok(equality(want,J),"literal two-end temporal price");edgeKernel++;
 const joined=Q.reduce((z,A)=>plus(z,plus(mul(mul(bracket(W,A),T),A),mul(mul(A,T),bracket(W,A)))),mat(8,()=>0));
 const rhs=sub(sub(bracket(W,T),bracket(W,J)),Phi(bracket(W,T)));
 ok(equality(joined,rhs),"paired temporal clock cancellation");correlated++;
 if(!equality(joined,mat(8,()=>0)))readback++;
 const identityJoined=Q.reduce((z,A)=>plus(z,plus(mul(bracket(W,A),A),mul(A,bracket(W,A)))),mat(8,()=>0));
 ok(equality(identityJoined,mat(8,()=>0)),"zero-step endpoint cancellation");
}
ok(readback>200&&physicalVersusFull>0,"nontrivial fixtures absent");
let guards=0;
const modulus=(x,y)=>{
 const r=Math.cosh(x)*Math.cos(y),i=Math.sinh(x)*Math.sin(y),a=r*r+i*i;
 return [r/a,-i/a];
};
for(const d of [0.25,0.14,0.05,0.02,0.007,0.002])
for(const step of [d/16,d/8,d/3,d/2]){
 const y1=Math.PI*(0.5-d),y2=Math.PI*(0.5-d+step),h=1/4096,lim=12*4096;let v=0;
 for(let i=0;i<=lim;i++){const a=modulus(i*h,y1),b=modulus(i*h,y2);v+=(i===0||i===lim?0.5:1)*Math.hypot(a[0]-b[0],a[1]-b[1]);}
 v*=h/Math.PI;
 ok(v>0&&v<=8*step/(d-step),"short guard L1 derivative bound");
 guards++;
}
console.log(JSON.stringify({chargeTraces,chargedSchatten,physicalVersusFull,correlated,edgeKernel,readback,guards}));
