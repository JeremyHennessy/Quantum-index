// Algebra/compact geometry check only. No sampling claim about the Wilson law.
let real=0,gauge=0,deriv=0,onshell=0;
const ck=(q,m)=>{if(!q)throw Error(m)};
const near=(a,b,t=1e-9)=>Math.abs(a-b)<=t;
const I=[1,0,0,0], Q=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const plus=(a,b)=>a.map((x,i)=>x+b[i]);
const sc=(a,t)=>a.map(x=>x*t);
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const exp=(q,x)=>plus(sc(I,Math.cos(x)),sc(q,Math.sin(x)));
const step=(x,i,t=1)=>x.map((v,j)=>v+(i===j?t:0));
const key=x=>x.join(",");
const norm2=a=>dot(a,a);
const im=x=>[0,x[1],x[2],x[3]];
const zeros=()=>[0,0,0,0];
function star(U,x,i){
  return [0,1,2,3].filter(j=>j!==i).flatMap(j=>[
    {j,a:mul(mul(U(x,j),U(step(x,j),i)),inv(U(step(x,i),j)))},
    {j,a:mul(mul(inv(U(step(x,j,-1),j)),U(step(x,j,-1),i)),U(step(step(x,j,-1),i),j))}
  ]);
}
function read(U,x,i,c){
  const u=U(x,i), st=star(U,x,i);
  return st.reduce((o,{j,a})=>{
    const p=mul(a,inv(u));
    o.W=plus(o.W,sc(im(p),-c[j])); o.L+=c[j]*(1-p[0]);o.raw=plus(o.raw,sc(a,c[j]));return o;
  },{W:zeros(), L:0,raw:zeros()});
}
const full=[1,1,1,1];
let seed=917513;
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
function unit(){
  const x=Array.from({length:4},()=>random()*2-1);return sc(x,1/Math.sqrt(norm2(x)));
}
for(const i of [0,1,2,3]) for(const j of [0,1,2,3]) for(const k of [0,1,2,3]){
  if(i===j||i===k||j>=k)continue;
  for(const h of [2,4,7]) for(const q of [1e-4,0.015,-0.031]){
    const f=new Map([[0,0]]);
    for(let t=0;t<h+2;t++)f.set(t+1,f.get(t)+Math.asin(q*(t+.5)));
    for(let t=-1;t>=-h-2;t--)f.set(t,f.get(t+1)-Math.asin(q*(t+.5)));
    const U=(x,l)=>l===i?exp(Q[(i+j)%3],f.get(x[j])-f.get(x[k])):I;
    const gmap=new Map();
    const g=x=>{let t=gmap.get(key(x));if(!t){t=unit();gmap.set(key(x),t);}return t};
    const Ug=(x,l)=>mul(mul(g(x),U(x,l)),inv(g(step(x,l))));
    const c=[0,0,0,0];c[j]=4/3;c[k]=-.5;c[[0,1,2,3].find(l=>l!==i&&l!==j&&l!==k)]=-5/6;
    for(let a=-h;a<=h;a++)for(let b=-h;b<=h;b++){
      const x=[0,0,0,0];x[j]=a;x[k]=b;x[i]=1;
      for(let l=0;l<4;l++){ck(norm2(read(U,x,l,full).W)<1e-25,"actual stationarity");real++;}
      const r=read(U,x,i,c);
      ck(near(norm2(r.W),q*q*(c[j]-c[k])**2,2e-14),"signed on-shell force");
      ck(near(norm2(r.raw),norm2(r.W)+r.L*r.L,2e-14),"exact chord split");
      const rg=read(Ug,x,i,c);
      ck(near(norm2(rg.raw),norm2(r.raw),2e-14)&&near(rg.L,r.L,1e-14),"noncommuting gauge transform");
      ck(norm2(read(Ug,x,i,full).W)<1e-25,"stationarity in transformed chart");gauge++;
    }
  }
}
for(let t=0;t<160;t++){
  const mp=new Map(), U=(x,l)=>{const k=key(x)+":"+l;let r=mp.get(k);if(!r){r=unit();mp.set(k,r)}return r};
  const x=zeros(),i=t%4, w=[-1,-.2,.4,1],av=w.filter((_,j)=>j!==i).reduce((s,z)=>s+z,0)/3, c=w.map(z=>z-av);
  const u=U(x,i),st=star(U,x,i), h=v=>st.reduce((s,{a,j})=>s+c[j]*(1-dot(v,a)),0);
  const r=read(U,x,i,c), eta=2e-5;
  let lap=0;
  for(let j=0;j<3;j++){
    const hi=h(mul(exp(Q[j],eta),u)),lo=h(mul(exp(Q[j],-eta),u));
    ck(near((hi-lo)/(2*eta),r.W[j+1],1e-8),"true tangent force");
    lap+=(hi+lo-2*r.L)/(eta*eta);
  }
  ck(near(lap,-3*r.L,1.4e-5),"true Haar laplacian");
  ck(near(norm2(r.raw),norm2(r.W)+r.L*r.L),"exact nonflat Pythagorean split");
  deriv++;
}
// Exact Laurent null over Z[sqrt(2)] with z_j=-1, z_k=3+2sqrt(2).
const zero=[0n,0n], one=[1n,0n], K=[3n,2n], Kr=[3n,-2n], N=[-1n,0n];
const add=([a,b],[c,d])=>[a+c,b+d], sm=([a,b],n)=>[n*a,n*b], sub=(a,b)=>add(a,sm(b,-1n));
const times=([a,b],[c,d])=>[a*c+2n*b*d,a*d+b*c], eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
ck(eq(times(K,Kr),one),"exact reciprocal");
for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
  if(i===j||i===k||j>=k)continue;
  const z=[one,one,one,one],zr=[...z]; z[j]=zr[j]=N; z[k]=K;zr[k]=Kr;
  const l=z.map((v,d)=>times(sub(one,v),sub(one,zr[d])));
  ck(eq(l.reduce(add,zero),zero)&&eq(l[j],[4n,0n])&&eq(l[k],[-4n,0n]),"exact null");
  for(let a=-3n;a<=3n;a++)for(let b=-3n;b<=3n;b++){
    const c=[0n,0n,0n,0n];c[j]=a;c[k]=b;c[[0,1,2,3].find(d=>d!==i&&d!==j&&d!==k)]=-a-b;
    const coeff=l.map((v,d)=>sm(v,c[d])).reduce(add,zero);
    ck(eq(times(coeff,coeff),[16n*(a-b)**2n,0n]),"rank-one transverse on-shell cross symbol");
    onshell++;
  }
}
console.log(JSON.stringify({stationaryCompactLinks:real,gaugeTransformedSites:gauge,arbitraryCompactTangentAndLaplacian:deriv,exactReciprocalNullRows:onshell}));
