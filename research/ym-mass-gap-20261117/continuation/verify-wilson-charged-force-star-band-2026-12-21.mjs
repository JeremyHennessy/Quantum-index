let checks=0;const ck=v=>{if(!v)throw Error('check '+checks);checks++};
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const conj=a=>[a[0],-a[1],-a[2],-a[3]];
const basis=Array.from({length:3},(_,a)=>Array.from({length:4},(_,i)=>Number(i===a+1)));
const ex=(a,t)=>[Math.cos(t),...basis[a].slice(1).map(x=>x*Math.sin(t))];
for(let p=1;p<=89;p++){
 const u=[Math.cos(.071*p),Math.sin(.071*p)*.6,Math.sin(.071*p)*.8,0];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
  const W=(t,s)=>1-mul(mul(ex(a,t),u),ex(b,-s))[0],h=1e-4;
  const fd=(W(h,h)-W(h,-h)-W(-h,h)+W(-h,-h))/(4*h*h);
  const exact=mul(mul(basis[a],u),basis[b])[0];ck(Math.abs(fd-exact)<2e-8);
  let avg=0;for(const r of [[1,0,0,0],...basis]){const v=mul(mul(r,u),conj(r));avg+=mul(mul(basis[a],v),basis[b])[0]/4;}
  ck(Math.abs(avg+(a===b?u[0]:0))<1e-14);
 }
}
const L=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i===j?4:(i>>1)===(j>>1)?0:-1));
const apply=x=>L.map(row=>row.reduce((s,a,i)=>s+a*x[i],0));
const kernel=[1,1,1,1,1,1];
for(const [x,d] of [[kernel,0],[[1,-1,0,0,0,0],4],[[0,0,1,-1,0,0],4],[[0,0,0,0,1,-1],4],[[1,1,-1,-1,0,0],6],[[1,1,1,1,-2,-2],6]])ck(apply(x).every((a,i)=>a===d*x[i]));
for(let j=1;j<=8000;j++){
 const a=Array.from({length:6},(_,i)=>(j*(17+31*i*i)+19*i)%19-9);const mean=a.reduce((s,x)=>s+x,0)/6;
 const x=a.map(t=>t-mean),y=apply(x);const s=x.reduce((v,t,i)=>v+t*y[i],0),n=x.reduce((v,t)=>v+t*t,0);
 ck(s>=4*n-1e-9&&s<=6*n+1e-9);
}
for(let j=1;j<500;j++){
 const C=j/13,k=2*C+1,A=768*C+1;
 ck(18*k/72+192*C*k/A<=k/2+1e-13);
}
console.log(checks);
