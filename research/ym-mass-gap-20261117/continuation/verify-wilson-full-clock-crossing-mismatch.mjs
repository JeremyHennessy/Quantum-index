// Exact center-track fixtures and numerical quaternion tests of the conditioned bond geometry.
function verify(){
 const ck=(z,s)=>{if(!z)throw Error(s)};
 const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
 const scale=(x,a)=>x.map(z=>a*z);
 const add=(x,y)=>x.map((z,i)=>z+y[i]);
 const norm=x=>Math.sqrt(dot(x,x));
 const unit=x=>scale(x,1/norm(x));
 const conj=([a,b,c,d])=>[a,-b,-c,-d];
 const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
 const mul3=(a,b,c)=>mul(mul(a,b),c);
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
 const rot=(x,y)=>{
  const c=dot(x,y);
  if(c< -1+1e-13){const base=Math.abs(x[0])<.8?[1,0,0]:[0,1,0];return [0,...unit(cross(x,base))];}
  return unit([1+c,...cross(x,y)]);
 };
 const perpendicular=u=>{
  let j=0;
  for(let i=1;i<u.length;i++)if(Math.abs(u[i])<Math.abs(u[j]))j=i;
  return unit(add(u.map((_,i)=>+(i===j)),scale(u,-u[j])));
 };
 const Acos=t=>Math.acos(Math.max(-1,Math.min(1,t)));
 const Phi=d=>8*Math.sin(d/4)**2/(3+Math.sqrt(5+4*Math.cos(d/2)));
 const E=(u,v,U,V,A,B)=>3-(.5*dot(u,v)+dot(v,V)+.5*dot(U,V)+dot(u,mul3(A,U,B)));
 let minimizers=0,adversarial=0,alignment=0,exactPaths=0,tables=0;
 const axes=[[1,0,0],[0,1,0],[0,0,1],unit([1,2,3]),unit([-3,4,2])];
 const e=(phi,x)=>[Math.cos(phi),...scale(x,Math.sin(phi))];
 for(const left of axes)for(const right of axes)for(let a=0;a<=12;a++)for(let b=0;b<=12;b++){
  const x=Math.PI*a/12,y=Math.PI*b/12,A=e(x,left),B=e(y,right);
  const u=rot(right,scale(left,-1)), w=mul3(conj(A),u,conj(B)), m=add(u,w);
  const V=norm(m)>1e-11?unit(m):perpendicular(u);
  const v=unit(add(scale(u,.5),V)), U=unit(add(w,scale(V,.5)));
  ck(Math.abs(dot(u,w)-Math.cos(x-y))<3e-12,"optimizer conjugacy");
  ck(Math.abs(E(u,v,U,V,A,B)-Phi(Math.abs(x-y)))<3e-12,"exact simultaneous minimizer");
  minimizers++;
 }
 let seed=524619;
 const u0=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296};
 const rand=()=>unit(Array.from({length:4},()=>2*u0()-1));
 for(let i=0;i<14000;i++){
  const [L,L1,R,R1,u,v,U,V]=Array.from({length:8},rand);
  const A=mul(conj(L),L1),B=mul(conj(R1),R);
  ck(E(u,v,U,V,A,B)+3e-13>=Phi(Math.abs(Acos(A[0])-Acos(B[0]))),"random bond frustration lower");
  adversarial++;
  const x=mul3(L,u,conj(R)), y=mul3(L1,U,conj(R1));
  ck(Math.abs(dot(x,y)-dot(u,mul3(A,U,B)))<2e-13,"exact Wilson left/right transport");
  const w=mul3(mul(x,R),conj(v),conj(L));
  ck(Math.abs(w[0]-dot(u,v))<2e-13,"exact magnetic alignment");
  alignment++;
 }
 for(const d of [1e-3,1e-4,1e-5])ck(Math.abs(Phi(d)/(d*d)-1/12)<1e-7,"thermal quadratic coefficient");
 ck(Math.abs(Phi(Math.PI)-(3-Math.sqrt(5)))<1e-14,"center exact cost");
 const K=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>BigInt((((i^j)&1)?2:5)*(((i^j)&2)?2:5))));
 const sign=(i,s)=>((i&1)===(i>>1))===(s===0)?3n:1n;
 const id=()=>K.map((r,i)=>r.map((_,j)=>i===j?1n:0n));
 const prod=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,x,k)=>s+x*b[k][j],0n)));
 const trace=a=>a.reduce((s,row,i)=>s+row[i],0n);
 const evalHistory=ys=>{
  let direct=id(),changed=id(),walls=0;
  for(let t=0;t<ys.length;t++){
   const A=ys[t],B=ys[(t+1)%ys.length],m=A^B;walls+=m;
   direct=prod(direct,K.map((row,i)=>row.map((v,j)=>sign(i,A)*v*sign(j,B))));
   changed=prod(changed,K.map((row,i)=>row.map((v,j)=>sign(i,0)*row[j^m]*sign(j,0))));
  }
  ck(trace(direct)===trace(changed)&&walls%2===0,"exact periodic center-wall gauge identity");
  return trace(direct);
 };
 for(let N=2;N<=8;N++){
  for(let bit=0;bit<2**N;bit++){evalHistory(Array.from({length:N},(_,i)=>(bit>>>i)&1));exactPaths++;}
  const clean=evalHistory(Array(N).fill(0)), defect=evalHistory([1,...Array(N-1).fill(0)]);
  ck(clean>defect&&clean*clean-defect*defect>0n,"positive normalized two-sided center table");
  tables++;
 }
 return {minimizers,adversarial,alignment,exactPaths,tables};
}
console.log(JSON.stringify(verify()));
