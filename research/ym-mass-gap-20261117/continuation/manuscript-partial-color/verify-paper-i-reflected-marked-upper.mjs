// Independent integer checks of reflected contraction, Wilson local cancellation,
// and the retained top sector on a genuine finite-group two-face comparator.
const A=(ok,m)=>{if(!ok)throw Error(m);};
const n=4,key=(x,i)=>[...x.map(v=>(v+n)%n),i].join(":");
const shift=(x,i,d=1)=>x.map((v,j)=>v+(i===j?d:0));
const o=[0,0,0],selected=key(o,0);
let faceChecks=0,shadowChecks=0,reflection=0;
const faces=[];
for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const p=[x,y,z];
 faces.push([[key(p,i),0],[key(shift(p,i),j),0],[key(shift(p,j),i),1],[key(p,j),1]]);
}
A(faces.filter(f=>f.some(([e])=>e===selected)).length===4,"four actual incident faces");
const q=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const qm=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=a=>[a[0],-a[1],-a[2],-a[3]];
let state=341;
const next=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return q[(state>>>14)%8];};
for(let seed=0;seed<96;seed++){
 const v=new Map(faces.flat().map(([e])=>[e,next()]));
 let old=null;
 for(const replacement of q){
   v.set(selected,replacement);let S=0,S0=0;
   for(const face of faces){
     const h=1-face.reduce((w,[e,s])=>qm(w,s?inv(v.get(e)):v.get(e)),q[0])[0];
     A(h>=0&&h<=2,"Wilson action");
     S+=h;
     if(face.some(([e])=>e===selected))S0+=h;
   }
   A(8-S0>=0,"positive bounded source");
   const total=S+8-S0;
   if(old===null)old=total;
   A(old===total,"source cancels precisely link-dependent action");
   faceChecks++;
 }
}
const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mul=(a,b)=>mat(a.length,(i,j)=>a[i].reduce((s,v,k)=>s+v*b[k][j],0n));
const trans=a=>mat(a.length,(i,j)=>a[j][i]),tr=a=>a.reduce((s,r,i)=>s+r[i],0n);
const eq=(a,b)=>a.every((r,i)=>r.every((x,j)=>x===b[i][j]));
const id=n=>mat(n,(i,j)=>i===j?1n:0n);
const binpow=(t,k)=>{let a=id(t.length);while(k){if(k%2)a=mul(a,t);t=mul(t,t);k=Math.floor(k/2);}return a;};
// Two plaquette holonomies of Z/3 on a true two-square tree quotient;
// six private spatial link increments and one shared increment with opposite signs.
const m=x=>(x%3+3)%3;
for(const z of [2n,3n,5n,7n]) {
 let density=Array(9).fill(0n);
 for(let u=0;u<3**7;u++){
   let k=u;const e=[];for(let i=0;i<7;i++){e.push(k%3);k=Math.floor(k/3);}
   const x=m(e[0]+e[1]+e[2]+e[6]),y=m(e[3]+e[4]+e[5]-e[6]);
   density[3*x+y]+=e.reduce((t,v)=>t*(v===0?z:1n),1n);
 }
 const K=mat(9,(i,j)=>density[3*m(Math.floor(i/3)-Math.floor(j/3))+m(i%3-j%3)]);
 const P3=mat(9,(i,j)=>i%3===j%3?1n:0n);
 const rest=Array.from({length:9},(_,i)=>i%3===0?4n:1n);
 const original=rest.map((v,i)=>v*(i<3?4n:1n));
 const TF=mat(9,(i,j)=>rest[i]*K[i][j]*rest[j]);
 const T=mat(9,(i,j)=>original[i]*K[i][j]*original[j]);
 A(eq(mul(P3,K),mul(K,P3))&&eq(mul(P3,TF),mul(TF,P3)),"P commutes with cancellation transfer");
 A(!eq(mul(P3,T),mul(T,P3)),"not truncating the unweighted experiment");
 for(let j=1;j<=40;j++){
   const power=binpow(TF,2*j),num=tr(mul(P3,power)),den=3n*tr(power);
   A(num>0n&&num<=den,"positive exact retention");
   if(j===40)A(1000n*num>999n*den,"retention approaches one");
   shadowChecks++;
 }
}
for(let k=0;k<250;k++){
 const B=mat(3,(i,j)=>BigInt(((3*i+5*j+7+k)**3)%13-6));
 const C=mat(3,(i,j)=>i===j?BigInt((k+i)%3-1):0n);
 const D=mat(3,(i,j)=>i===j?BigInt((2*k+j)%3-1):0n);
 const W=mul(mul(mul(C,B),D),trans(B)),U=mul(B,trans(B));
 for(let p=1;p<=8;p++){let a=tr(binpow(W,p));if(a<0n)a=-a;A(a<=tr(binpow(U,p)),"unchanged weighted half, cyclic domination");reflection++;}
}
console.log(JSON.stringify({faceChecks,shadowChecks,reflection}));