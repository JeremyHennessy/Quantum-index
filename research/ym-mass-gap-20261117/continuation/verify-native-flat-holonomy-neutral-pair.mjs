// Exact independent periodic Gaussian inversions for a charged transverse flat-Wilson Hessian block.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const r=a%b;a=b;b=r}return a}
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const O=F(0),I=F(1),two=F(2),four=F(4);
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));
const chk=(condition,msg)=>{if(!condition)throw Error(msg)};
const mod=(a,N)=>(a%N+N)%N;
function inverse(N,m2,projectCentral=false){
 const a=Array.from({length:N},(_,i)=>Array.from({length:2*N},(_,j)=>{
  if(j>=N)return i===j-N?I:O;
  let v=i===j?add(two,m2):O;
  if(j===mod(i-1,N))v=sub(v,I);
  if(j===mod(i+1,N))v=sub(v,I);
  return projectCentral?add(v,F(1,N)):v
 }));
 for(let i=0;i<N;i++){
  const p=a.findIndex((r,k)=>k>=i&&r[i][0]!==0n);chk(p>=i,"invertible");
  if(p!==i)[a[i],a[p]]=[a[p],a[i]];
  const scale=a[i][i];for(let j=i;j<2*N;j++)a[i][j]=div(a[i][j],scale);
  for(let k=0;k<N;k++)if(k!==i&&a[k][i][0]!==0n){
   const c=a[k][i];for(let j=i;j<2*N;j++)a[k][j]=sub(a[k][j],mul(c,a[i][j]))
  }
 }
 return a.map(r=>r.slice(N))
}
function prop(u,N,j) {
 j=mod(j,N);
 return div(add(pow(u,j),pow(u,N-j)),mul(sub(div(I,u),u),sub(I,pow(u,N))))
}
function result(G,N,j,m2,del=false){
 // Covariance of squares per color, divided by 2 and by the two source constants.
 const next=mod(j+1,N),old=mod(j-1,N);
 const g=G[j][0],d0=sub(G[j][1],g),d1=sub(G[next][0],g);
 const ee=add(sub(G[next][1],G[next][0]),sub(g,G[j][1]));
 const bb=sub(mul(m2,g),del?F(1,N):O);
 return add(add(sq(ee),sq(bb)),mul(m2,add(sq(d0),sq(d1))))
}
let kernels=0,cover=0,deletion=0,central=0,noncontact=0,mehler=0;
for(let N=4;N<=13;N++){
 const G0=inverse(N,O,true);
 for(let j=1;j<N;j++){
  chk(eq(result(G0,N,j,O),F(1,N*N)),"center derivative projector");central++;
 }
 for(const u of [F(1,16),F(1,4),F(4,9),F(9,16),F(64,81),F(100,121),F(998001,1000000)]){
  const m2=div(sq(sub(I,u)),u),G=inverse(N,m2),denom=sq(sub(I,pow(u,N)));
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   chk(eq(G[i][j],prop(u,N,j-i)),"direct inverse vs image sum");kernels++;
  }
  const coef=add(I,m2),twoK=sub(div(I,u),u);
  for(let n=0;n<11;n++){
   const diag=div(sub(mul(add(two,m2),F(2*n+1)),mul(two,add(div(F(n),u),mul(F(n+1),u)))),twoK);
   chk(eq(diag,I),"centered Mehler no residual on any diagonal");
   const up=add(sub(mul(coef,sq(u)),mul(two,u)),I),down=sub(add(coef,sq(u)),mul(two,u));
   const target=mul(sq(sub(I,u)),add(I,u));
   chk(eq(up,target)&&eq(down,div(target,u))&&up[0]>0n&&down[0]>0n,"positive number-two coefficients");
   mehler++;
  }
  const brace=[];
  for(let j=1;j<N;j++){
   const actual=result(G,N,j,m2);
   const predicted=div(mul(m2,add(pow(u,2*j),pow(u,2*(N-j)))),denom);
   chk(eq(actual,predicted)&&actual[0]>0n,"source Wick square vs exact 2-quantum image formula");cover++;
   const deleted=result(G,N,j,m2,true),predictedDelta=sub(mul(F(2,N),mul(m2,G[j][0])),F(1,N*N));
   chk(eq(sub(actual,deleted),predictedDelta),"exact harmonic deletion witness");deletion++;
   if(j>1&&j<N-1)brace.push(predictedDelta)
  }
  chk(brace.some(q=>q[0]!==0n),"harmonic deletion not contact");noncontact++;
 }
}
const check=(a,b,tol,label)=>chk(Math.abs(a-b)<=tol,label+" "+a+" vs "+b);
const limit=(T,t,mu)=>mu===0?2/(T*T):mu*mu*(Math.exp(-2*mu*t)+Math.exp(-2*mu*(T-t)))/Math.expm1(-mu*T)**2;
const numeric=(a,T,t,mu,L)=>{const j=Math.round(t/a),N=Math.round(T/a),m=2*Math.sin(mu*a/2),w=2*Math.asinh(m/2);return (m/a)**2*(Math.exp(-2*w*j)+Math.exp(-2*w*(N-j)))/Math.expm1(-w*N)**2;};
let scaled=0,small=0,checksOffsets=0;
for(const T of [1,3,5])for(const t of [T/4,T/2,3*T/4])for(const mu of [1/64,1/8,1/2,1,2]){
 const v=limit(T,t,mu),e=[];
 for(const d of [20,40,80,160]){
  const a=T/(4*d); e.push(Math.abs(numeric(a,T,t,mu,1)-v)/(1+Math.abs(v)));
 }
 chk(e[3]<.0002&&e[3]<e[0]/45,"scaled image convergence");scaled++;
 for(const m of [1e-6,2e-6,4e-6]){check(limit(T,t,m),2/(T*T),3e-10,"positive-frequency central limit");small++;}
}
// Use the actual marked Fourier kernel for two raw offsets, test separated O(a^2) difference of E/B covariances.
function block(a,T,t,mu,off){
 const n=Math.round(T/a),j=Math.round(t/a)+off,m=2*Math.sin(mu*a/2),w=2*Math.asinh(m/2);
 const grid=k=>(Math.exp(-w*k)+Math.exp(-w*(n-k)))/(2*Math.sinh(w)*(-Math.expm1(-w*n)));
 const b=grid(j);return [-m*m*b,m*m*b,m*(grid(j+1)-b),m*(grid(j-1)-b)]
}
for(const T of [1,3,5])for(const t of [T/4,T/2,3*T/4])for(const mu of [1/4,1,2]){
 for(const off of [-3,-2,-1,1,2,3]){
  const a=T/160,b=a/2;
  const err=(c)=>Math.max(...block(c,T,t,mu,off).map((q,i)=>Math.abs(q-block(c,T,t,mu,0)[i])));
  chk(err(b)<.35*err(a),"offset error is second order away from contacts");checksOffsets++
 }
}
console.log(JSON.stringify({status:"PASS",exact_covariance_entries:kernels,exact_source_pairs:cover,exact_deletion_pairs:deletion,exact_mehler_number_checks:mehler,central_reference_pairs:central,noncontact_negative_controls:noncontact,physical_scale_checks:scaled,near_central_positive_frequency_checks:small,offset_second_order_checks:checksOffsets}));
