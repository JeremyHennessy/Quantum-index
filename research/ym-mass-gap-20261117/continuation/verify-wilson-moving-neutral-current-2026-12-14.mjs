// Exact algebra fixtures, not finite-volume eigenvalue fits.
// Standalone: node verify-wilson-moving-neutral-current-2026-12-14.mjs
const ok=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ok(b,"denominator");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g]};
const plus=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), times=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const map=(a,f)=>mat(a.length,(i,j)=>f(a[i][j],i,j)),sc=(a,z)=>map(a,x=>times(x,z));
const add=(a,b)=>map(a,(x,i,j)=>plus(x,b[i][j])),neg=a=>sc(a,q(-1)),sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>mat(a.length,(i,j)=>a[i].map((x,k)=>times(x,b[k][j])).reduce(plus,q(0)));
const com=(a,b)=>sub(mul(a,b),mul(b,a)),zero=a=>a.every(b=>b.every(x=>x[0]===0n));
let seed=87619872,nEntry=0,resonant=0;
const rnd=m=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%m};
for(let c=0;c<22;c++){
 const n=4+c%4,grade=Array.from({length:n},(_,i)=>i<2?0:i<4?2:rnd(8)),K=mat(n,(i,j)=>q(i===j?grade[i]:0));
 const za=()=>mat(n,()=>q(0)),E=a=>map(a,(x,i,j)=>grade[i]===grade[j]?x:q(0)),I=a=>map(a,(x,i,j)=>grade[i]===grade[j]?q(0):q(x[0],x[1]*BigInt(grade[i]-grade[j])));
 const Wp=Array.from({length:3},()=>mat(n,(i,j)=>i===j?q(30+rnd(9)):q(rnd(9)-4)));
 for(const W of Wp)for(let i=0;i<n;i++)for(let j=0;j<i;j++)W[i][j]=W[j][i];
 for(const coeff of [[1,1,1],[2,-3,7],[-3,-1,9]]){
  const f=coeff.map(x=>q(x,4));
  const W=Wp.reduce(add,za()),Wq=Wp.map((w,i)=>sc(w,f[i])).reduce(add,za());
  const W0=E(W),W0q=E(Wq),W1=sub(W,W0),L=I(W),Lq=I(Wq);
  const Mq=com(L,W0q),D=E(com(W1,L)),Dq=E(com(W1,Lq));
  const Q1=neg(add(Mq,sc(Dq,q(1,2)))),Q2=neg(I(com(W,Q1)));
  const J0=com(W0,W0q),J1=sc(sub(com(W0q,D),com(W0,Dq)),q(1,2)),R=com(W,Q2);
  const assert=(X,msg)=>{ok(zero(X),msg);nEntry+=n*n};
  let literal0=za(),literal1=za();
  for(let x=0;x<3;x++)for(let r=0;r<3;r++){
   let df=plus(f[x],times(q(-1),f[r]));literal0=add(literal0,sc(com(E(Wp[r]),E(Wp[x])),times(df,q(1,2))));
   for(let p=0;p<3;p++){
    const dpr=E(com(sub(Wp[p],E(Wp[p])),I(Wp[r])));
    literal1=add(literal1,sc(com(E(Wp[x]),dpr),times(df,q(1,2))));
   }
  }
  assert(sub(J0,literal0),"literal pair gradient");
  assert(sub(J1,literal1),"literal triple gradient");
  if(coeff[0]===coeff[1]){assert(J0,"rest J0");assert(J1,"rest J1")}else if(!zero(J0))resonant++;
  for(const g of [q(1,13),q(2,3)]){
   const g2=times(g,g),g3=times(g2,g),H=add(K,sc(W,g)),Q=add(W0q,add(sc(Q1,g),sc(Q2,g2)));
   const res=add(sc(J0,g),add(sc(J1,g2),sc(R,g3)));
   const U=add(com(W,Lq),add(Q1,sc(Q2,g)));
   assert(sub(com(H,Q),res),"exact moving conservation");
   assert(sub(com(H,Wq),add(sub(com(H,com(H,Lq)),sc(com(H,U),g)),res)),"exact energy-multiplied source");
  }
 }
}
const kinetic=(j,k,l)=>3*j*(j+2)+3*k*(k+2)+l*(l+2);
const tri=(j,k,l)=>l>=Math.abs(j-k)&&l<=j+k&&(j+k+l)%2===0;
ok(tri(0,4,4)&&tri(1,4,3)&&kinetic(0,4,4)===96&&kinetic(1,4,3)===96,"isotropic actual shell");
ok(3*(1+2)===9&&4*(4+2)-3*(3+2)===9,"edge charges");
ok(times(q(1,4),q(4,2*5))[0]===1n&&times(q(1,4),q(4,2*5))[1]===10n,"shared color transition weight");
const phase=[[1,0],[0,1],[-1,0],[0,-1]];
let corners=0;
for(let i=0;i<4;i++)for(let k=0;k<4;k++){
 const [a,b]=phase[i],[c,d]=phase[(i+k)%4];
 // Twice the three +3 weighted edges and single -9 weighted edge.
 ok(6*a+6*(a+c)-18*c===12*(a-c)&&6*b+6*(b+d)-18*d===12*(b-d),"literal edge endpoint stencil");
 corners++;
}
ok(resonant>0,"stress test missed all neutral currents");
console.log(JSON.stringify({nEntry,resonant,corners}));
