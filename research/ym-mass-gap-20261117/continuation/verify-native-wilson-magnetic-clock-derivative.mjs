// node verify-native-wilson-magnetic-clock-derivative.mjs
const ok=(x,m)=>{if(!x)throw Error(m)};
const M=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const I=n=>M(n,(i,j)=>+(i===j)), mul=(a,b)=>M(a.length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0));
const add=(a,b)=>M(a.length,(i,j)=>a[i][j]+b[i][j]), ss=(a,t)=>M(a.length,(i,j)=>t*a[i][j]);
const dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0), norm=x=>Math.sqrt(dot(x,x)), av=(A,v)=>A.map(x=>dot(x,v));
const Ainv=a=>{
 const n=a.length,t=a.map((r,i)=>r.concat(I(n)[i]));
 for(let i=0;i<n;i++){
  let p=i;for(let j=i+1;j<n;j++)if(Math.abs(t[j][i])>Math.abs(t[p][i]))p=j;[t[p],t[i]]=[t[i],t[p]];
  const u=t[i][i];ok(Math.abs(u)>1e-18,'positive pivot');
  t[i]=t[i].map(x=>x/u);for(let j=0;j<n;j++)if(j!==i){const z=t[j][i];t[j]=t[j].map((v,l)=>v-z*t[i][l]);}
 }
 return t.map(x=>x.slice(n));
};
const deg=(a,h)=>{let r=I(a.length);for(let k=0;k<h;k++)r=mul(r,a);return r;};
const kron=(a,b)=>M(a.length*b.length,(i,j)=>a[Math.floor(i/b.length)][Math.floor(j/b.length)]*b[i%b.length][j%b.length]);
const exp=(V,t)=>{const m=(V[0][0]+V[1][1])/2,D=add(V,ss(I(2),-m)),r=Math.hypot(D[0][0],D[0][1]);
 return ss(add(ss(I(2),Math.cosh(t*r)),ss(D,r?Math.sinh(t*r)/r:t)),Math.exp(m*t));};
const near=(a,b,t=1e-7)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
let fds=0,trap=0,vectors=0,spect=0,sharp=0;
for(const h of [1,2,3,4,7,10,16])for(const x of [.72,.82,.93,.99])for(let k=0;k<10;k++){
 const T=[[1,0],[0,x]],V=[[.6*Math.cos(k-.3),.8*Math.sin(k+.55)],[.8*Math.sin(k+.55),-.71*Math.cos(k+.24)]];
 const vl=kron(V,I(2)),vr=kron(I(2),V),B=add(vl,ss(vr,-1));
 const C=kron(deg(T,h),I(2)),D=kron(I(2),deg(T,h));
 const q=(t,e)=>{const F=exp(V,t/2),P=deg(mul(F,mul(T,F)),h),L=kron(P,I(2)),R=kron(I(2),P);
  return mul(add(L,ss(R,-1)),Ainv(add(add(L,R),ss(I(4),e))));};
 const hprime=h>=2?h/2:1;
 for(const eps of [0,.00002,.008,.2]){
  let E=M(4,()=>0);
  for(let j=0;j<=h;j++){
   const t=j/h,w=(j===0||j===h)?1:2;
   const fl=t=>M(4,(i,j)=>i===j?C[i][i]**t*(D[i][i]+eps/2)**(1-t)/(C[i][i]+D[i][i]+eps):0);
   const fr=t=>M(4,(i,j)=>i===j?(C[i][i]+eps/2)**t*D[i][i]**(1-t)/(C[i][i]+D[i][i]+eps):0);
   E=add(E,ss(add(mul(fl(t),mul(vl,fl(1-t))),ss(mul(fr(t),mul(vr,fr(1-t))),-1)),w));
  }
  const dt=1e-5,num=ss(add(q(dt,eps),ss(q(-dt,eps),-1)),1/(2*dt));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){ok(near(num[i][j],E[i][j],3e-7),'independent centered difference of exact heated pair, including epsilon');fds++;}
  if(eps===0){
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)ok(near(E[i][j],E[j][i]),'self-adjoint derivative');
   const span=Math.hypot(V[0][0]-V[1][1],2*V[0][1]);
   for(let j=0;j<12;j++){
    const u=Array.from({length:4},(_,i)=>Math.sin(i*3.17+j*.83+.1)),w=av(E,u);
    ok(norm(w)<=hprime*span*norm(u)+1e-7,'all tested vectors satisfy dimension-free bound');
    let sum=0;
    for(let t=0;t<=h;t++){
     const ff=u.map((y,i)=>C[i][i]**(t/h)*D[i][i]**(1-t/h)/(C[i][i]+D[i][i])*y);
     sum+=((t===0||t===h)?.5:1)*norm(av(B,ff))**2;
    }
    ok(norm(w)<=2*Math.sqrt(h>=2?h/4:.5)*Math.sqrt(sum)+1e-7,'source-weighted gradient bound');
    vectors++;
   }
  }
 }
}
for(let h=1;h<=70;h++)for(const u of [-110,-55,-16,-6,-.25,-.01,0,.01,.25,6,16,55,110]){
 const s=Math.exp(u);let sum=0;
 for(let k=0;k<=h;k++)sum+=((k===0||k===h)?.5:1)*(s**(k/h)/(1+s))**2;
 const formula=u===0?h/4:.5*Math.tanh(u/2)/Math.tanh(u/h);
 ok(near(sum,formula,1e-11)&&sum<=(h>=2?h/4:.5)+1e-12,'exact weighted geometric/trapezoid coefficient');trap++;
}
for(const h of [2,4,10,25,47,71])for(const p of [-1.4,-.5,.2,1.1,2.7]){
 const x=Math.exp(p),v=2.2;
 const q=t=>Math.tanh(h*t*v/2);
 ok(near((q(1e-8)-q(-1e-8))/2e-8,h*v/2,1e-10),'coincident positive clocks attain h/2 coefficient');
 for(const u of [1,1e-7,1e-19,1e-50,1e-101,1e-180])for(const y of [.35,1.1,2.7]){
  ok(near((u*x-u*y)/(u*x+u*y),(x-y)/(x+y),1e-12),'hot spectator positive clock cancels');
  for(const t of [0,.15,.5,.7,1])
   ok(near((u*x)**t*(u*y)**(1-t)/(u*x+u*y),x**t*y**(1-t)/(x+y),1e-11),'hot spectator source filter invariant');
  spect++;
 }
 sharp++;
}
console.log(JSON.stringify({finiteDifferenceEntries:fds,sourceVectors:vectors,exactTrapezoidChecks:trap,commutingSharp:sharp,hotSpectatorScales:spect}));
