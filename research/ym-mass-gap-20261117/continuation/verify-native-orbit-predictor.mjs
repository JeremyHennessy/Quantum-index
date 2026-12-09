// Quaternion/forest, exact finite orbit-channel and non-Abelian controls.
const ok=(v,m)=>{if(!v)throw Error(m)};
const near=(a,b,e=3e-12)=>Math.abs(a-b)<=e*(1+Math.abs(a)+Math.abs(b));
const one=[1,0,0,0],I=[0,1,0,0],J=[0,0,1,0];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const ds=(a,b)=>a.reduce((r,x,i)=>r+(x-b[i])**2,0);
let seed=17391;
function u(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
function q(){let a;do{a=[u()*2-1,u()*2-1,u()*2-1,u()*2-1]}while(Math.hypot(...a)<1e-6);return a.map(x=>x/Math.hypot(...a))}
const e=[[0,1],[2,1],[3,2],[4,5],[1,3],[2,4],[5,3],[4,0],[0,5]];
const T=[0,1,2,3],roots=[0,4];
const action=(P,g)=>P.map((h,i)=>mul(mul(g[e[i][0]],h),inv(g[e[i][1]])));
const cost=(P,Q)=>P.reduce((a,x,i)=>a+ds(x,Q[i]),0);
function forest(P){
 const g=Array(6);for(const i of roots)g[i]=one;
 for(let j=0;j<6;j++)for(const i of T){const [a,b]=e[i];if(g[a]&&!g[b])g[b]=mul(g[a],P[i]);else if(g[b]&&!g[a])g[a]=mul(g[b],inv(P[i]));}
 return [action(P,g),g];
}
let rooted=0,links=0,align=0,controls=0,pairs=0,post=0;
for(let k=0;k<480;k++){
 const P=e.map(q),Q=e.map(q),[p,g]=forest(P),[z,h]=forest(Q);
 for(const i of T){ok(ds(p[i],one)+ds(z[i],one)<1e-28,"both orientations normalize");links++}
 const rel=g.map((x,i)=>mul(inv(h[i]),x));
 ok(near(cost(z,p),cost(Q,action(P,rel))),"relative alignment cost");
 const w=Array.from({length:6},(_,i)=>roots.includes(i)?one:q());
 const ung=action(P,w);
 ok(cost(ung,P)>1e-9&&cost(forest(ung)[0],p)<1e-27,"pure interior gauge profile");
 // Near-orbit perturbation on one residual edge; relative price remains exact.
 const theta=1e-4*(1+k%13),ang=[Math.cos(theta),Math.sin(theta),0,0], j=4+k%5;
 const v=ung.map((y,i)=>i===j?mul(ang,y):y);
 ok(near(cost(forest(v)[0],p),4*Math.sin(theta/2)**2)&&cost(v,P)>1e-8,"near orbit");
 rooted++;align++;
}
const conj=(h,x)=>mul(mul(h,x),inv(h));
const commute=(x,y)=>mul(mul(mul(x,y),inv(x)),inv(y));
for(const h of [one,I,J,q()]){
 ok(near(I[0],J[0])&&near(commute(conj(h,I),conj(h,I))[0],1)&&near(commute(conj(h,I),conj(h,J))[0],-1),"relative holonomy not determined by separate traces");controls++;
}
const aff=(a,b)=>a.reduce((r,x,i)=>r+Math.sqrt(x*b[i]),0);
const quotient = a=>a.reduce((r,x,i)=>(r[i%3]+=x,r),[0,0,0]);
const shift=(a,s)=>a.map((_,i)=>a[(i+3*s)%a.length]);
for(let k=0;k<600;k++){
 const density=()=>{const a=Array.from({length:12},()=>.001+u()**3);const z=a.reduce((p,x)=>p+x,0);return a.map(x=>x/z)};
 const P=[density(),density(),density(),density()],w=[.13,.27,.21,.39],F=[-2,0,3,k%17],R=P.map(quotient);
 for(let i=0;i<4;i++)for(let j=0;j<i;j++)for(let s=0;s<4;s++){ok(aff(R[i],R[j])+1e-14>=aff(P[i],shift(P[j],s)),"quotient dominates separately aligned affinity");pairs++}
 const m=F.reduce((z,x,i)=>z+x*w[i],0), p=R[0].map((_,j)=>w.reduce((s,t,i)=>s+t*R[i][j],0));
 const E=p.map((v,j)=>w.reduce((s,t,i)=>s+t*R[i][j]*F[i],0)/v);
 const v=E.reduce((s,x,i)=>s+p[i]*(x-m)**2,0);
 let b=0;for(let i=0;i<4;i++)for(let j=0;j<i;j++)b+=w[i]*w[j]*(F[i]-F[j])**2*(1-aff(R[i],R[j])**2);
 ok(v<=b+1e-12,"orbit posterior variance bound");post++;
}
// SU(2) center pair exactly cancels quaternion first moment; raw chord
// average is two while any physical comparison of a gauge pair is zero.
for(let k=0;k<65;k++){const a=q(),b=q();ok(near((ds(a,b)+ds(a,b.map(x=>-x)))/2,2),"complete gauge angle cost");controls++}
function logZ(x){
 let z=0;
 for(let i=1;i<8192;i++){
  const t=i*Math.PI/8192;
  z+=Math.exp(-x*2*Math.sin(t/2)**2)*Math.sin(t)**2;
 }
 return x+Math.log(2*z/8192);
}
let asym=0, prev=1;
const rates=[];
for(const x of [1,2,4,8,16,32,64,128,256,512,1024]){
 const denom=logZ(x);
 let sum=0;
 for(let i=1;i<1024;i++){
  const t=i*Math.PI/1024;sum+=Math.sin(t)**2*Math.exp(2*(logZ(x*Math.cos(t/2))-denom));
 }
 const a=2*sum/1024;
 ok(a<prev&&a>0,"a uniformly oriented edge loses raw affinity");
 if(x>=32)ok(a*x**1.5<4&&a*x**1.5>1,"numerical inverse three-halves regime");
 prev=a;rates.push([x,a]);asym++;
}
console.log(JSON.stringify({rooted,links,align,controls,pairs,post,asym,rates}));
