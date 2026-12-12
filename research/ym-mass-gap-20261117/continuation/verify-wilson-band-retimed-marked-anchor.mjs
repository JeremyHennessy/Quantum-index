// Node >=18. Exact dyadic matrix tests of band-retimed signed Wilson anchor insertions.
import assert from 'node:assert/strict';
const fixed=1920;
const bpow=n=>{assert(n>=0);return 1n<<BigInt(n)};
const c=(k,weight,d)=>BigInt(weight)*bpow(d-k);
const M=(len,fn)=>Array.from({length:len},(_,i)=>Array.from({length:len},(_,j)=>fn(i,j)));
let left=0,right=0,weighted=0,normal=0,parity=0,tail=0;
for(let trial=0;trial<100;trial++){
 const n=3,energies=[0,2+trial%3,5+trial%5];
 const W=M(n,(i,j)=>((1+trial+13*Math.min(i,j)+9*Math.max(i,j))%11)-5);
 const P=M(n,(i,j)=>((3+trial+17*i+7*j)%13)-6);
 const tau=8+2*(trial%7),B=4*tau,r=1+trial%2,s=2*tau-1-r;
 const Z=energies.reduce((z,e)=>z+bpow(B*(energies[2]-e)),0n);
 const mu=energies.reduce((z,e,i)=>z+BigInt(W[i][i])*bpow(B*(energies[2]-e)),0n);
 const v=(i,j)=>BigInt(W[i][j])*Z-(i===j?mu:0n);
 const side=(which,l,i,k,V)=>energies.reduce((z,em,m)=>{
  const [ei,ek]=[energies[i],energies[k]];
  if(which==='left')return z+c(l*ei+(s-l)*em+r*ek,V(i,m)*BigInt(P[m][k]),fixed);
  return z+c(s*ei+(r-l)*em+l*ek,BigInt(P[i][m])*V(m,k),fixed);
 },0n);
 function ret(which,l,i,k){
  const [ei,ek]=[energies[i],energies[k]];
  return energies.reduce((z,em,m)=>which==='left'
      ?z+c((s-l)*em+(r+l)*ek,v(i,m)*BigInt(P[m][k]),fixed)
      :z+c((s+l)*ei+(r-l)*em,BigInt(P[i][m])*v(m,k),fixed),0n);
 }
 const nominal=(i,j)=>BigInt(W[i][j])*Z;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const Y=c(s*energies[i]+r*energies[j],P[i][j],fixed);
  const gaps=[tau/2,3*tau/2],a=gaps.reduce((z,l)=>z+side('left',l,i,j,nominal),0n);
  const d=gaps.reduce((z,l)=>z+side('left',l,i,j,v),0n);
  assert(d===a-2n*mu*Y);normal++;
 }
 for(const [kind,l] of [['left',tau/2],['left',3*tau/2],['right',1]]){
  let ordinary=0n,changed=0n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const ell=(kind==='left'?1:-1)*l*(energies[j]-energies[i]);
   const D=side(kind,l,i,j,v),R=ret(kind,l,i,j);
   assert((ell>=0?D===R*bpow(ell):D*bpow(-ell)===R));
   if(kind==='left')left++;else right++;
   // Signed compact-test coefficients in the true gap, not in absolute energy.
   const e=energies[j]-energies[i];
   const f=e>=-1&&e<=4?(3-e):0;
   const Y=c(s*energies[i]+r*energies[j],P[i][j],fixed);
   ordinary+=BigInt(f)*Y*D*bpow(500);
   changed+=BigInt(f)*Y*R*bpow(500+ell);
  }
  assert(ordinary===changed);weighted++;
 }
}
for(let h=7;h<120;h++)for(let m=1;m<4;m++){
 // Doubled times in units a/2. True W-to-core and all cyclic reflected heat gaps are integral.
 const r2=2*m+(h%2),d02=2,b2=h-d02-r2;
 if(b2<2)continue;
 const s2=4*h-d02-r2,l12=h,l22=3*h;
 assert(b2%2===0&&2*l12%2===0&&2*r2%2===0);
 assert(s2-l22===b2&&(r2+l22)%2===0&&(r2+l12)%2===0);
 parity++;
}
for(let e=1;e<=128;e++){
 // On H=diag(0,e*log(2)), the uncompensated retimed insertion tends to zero.
 const s=6,r=1,l=2,P=[[0n,bpow(r*e)],[bpow(r*e),bpow((s+r-l)*e)]];
 const W=[[0n,1n],[1n,0n]];
 const N=8*e;
 const Y=M(2,(i,j)=>c(s*i*e+r*j*e,P[i][j],N));
 const dot=M(2,(i,k)=>[0,1].reduce((z,m)=>z+c((l*i+(s-l)*m+r*k)*e,W[i][m]*P[m][k],N),0n));
 const pref=M(2,(i,k)=>[0,1].reduce((z,m)=>z+c(((s-l)*m+(r+l)*k)*e,W[i][m]*P[m][k],N),0n));
 assert(Y[0][1]===bpow(N)&&dot[0][1]===bpow(N)&&pref[0][1]===bpow(N-l*e));
 assert(pref.flat().reduce((a,b)=>a+b*b,0n)<=3n*bpow(2*(N-l*e)));
 tail++;
}
console.log(JSON.stringify({left,right,weighted,normal,parity,tail}));
