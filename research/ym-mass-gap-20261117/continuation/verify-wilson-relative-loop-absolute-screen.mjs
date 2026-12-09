// Actual oriented Wilson staples and one-link conditional relative read.
const ok=(v,s)=>{if(!v)throw Error(s)};
const eq=(a,b,e=2e-11)=>Math.abs(a-b)<=e*(1+Math.abs(a)+Math.abs(b));
const id=[1,0,0,0],q=t=>[Math.cos(t),Math.sin(t),0,0];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const L=7, start=[0,0,0,0],mod=v=>((v%L)+L)%L;
function step(x,i){const y=[...x],a=Math.abs(i)-1;y[a]=mod(y[a]+Math.sign(i));return y}
function edge(x,i){return [...(i>0?x:step(x,i)),Math.abs(i)].join(':')}
function path(ds){
 let x=[...start];return ds.map(i=>{const k=edge(x,i);x=step(x,i);return [k,Math.sign(i)]});
}
const target=edge(start,1), st=[2,-2,3,-3,4,-4].map(t=>path([t,1,-t])), W=path([-1,2,2,1,1,1,-2,-2,-1]);
const all=st.flat();
ok(new Set(all.map(x=>x[0])).size===18,"all 18 staple constituents distinct");
ok(W.every(x=>!all.some(y=>x[0]===y[0])&&x[0]!==target),"common external comparator path is independent");
function travel(ds,values){return ds.reduce((a,[k,s])=>mul(a,s>0?(values[k]||id):inv(values[k]||id)),id)}
function normMean(lambda){
 let z=0,m=0;
 for(let j=1;j<4096;j++){
  const t=j*Math.PI/4096,xy=Math.cos(t),p=Math.exp(-2*lambda*Math.sin(t/2)**2)*Math.sin(t)**2;
  z+=p;m+=p*xy;
 }
 return m/z;
}
const norm=v=>Math.hypot(...v);
const invch=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
let geom=0,pairs=0,conditional=0,thermal=0,gauge=0;
for(const beta of [.1,1,4,16,64,256,1024])for(const theta of [.005,.08,.2,.6,1]){
 const ref={[W[0][0]]:q(-Math.PI/2)};
 ok(eq(travel(W,ref)[1],1),"reference actual path");
 for(const [k,sign] of all){
  const v={...ref,[k]:q(sign*theta)}, S=st.map(a=>travel(a,v)).reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0,0,0]);
  ok(eq(S[0],5+Math.cos(theta))&&eq(S[1],Math.sin(theta)),"exact one-edge update in six oriented staples");geom++;
  const n=norm(S),out=normMean(beta*n)*mul(S.map(x=>x/n),inv(travel(W,v)))[0];
  ok(eq(out,normMean(beta*n)*Math.sin(theta)/n),"exact physical read response");
  ok(eq(out/(2*Math.sin(theta/2)),normMean(beta*n)*Math.cos(theta/2)/n),"transport Lipschitz quotient");pairs++;
 }
 const v={...ref};for(const a of st){const [k,s]=a[1];v[k]=q(s*theta)}
 const S=st.map(a=>travel(a,v)).reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0,0,0]);
 ok(eq(norm(S),6)&&eq(normMean(6*beta)*mul(S.map(x=>x/6),inv(travel(W,v)))[0],normMean(6*beta)*Math.sin(theta)),"coherent actual transport has gain approaching one");conditional++;
}
let old=0;
for(const beta of [8,32,128,512,2048,8192]){
 const t=1/Math.sqrt(beta),r=Math.sqrt(26+10*Math.cos(t)),L=18*normMean(beta*r)*Math.cos(t/2)/r;
 ok(L>2.8&&L<3.01&&L>old,"absolute neighbor row approaches three");
 const G=normMean(6*beta)*Math.cos(t/2);ok(G<1&&G>.9,"coherent response at thermal scale");
 old=L;thermal++;
}
const g=q(.31), h=[Math.cos(-.81),0,Math.sin(-.81),0],U=[.5,.5,.5,.5],Q=q(1.11);
const transform=(x)=>mul(mul(g,x),inv(h));
ok(eq(mul(U,inv(Q))[0],mul(transform(U),inv(transform(Q)))[0])&&eq(invch(U,Q),invch(transform(U),transform(Q))),"anchored trace and distance independent of common frames");gauge++;
console.log(JSON.stringify({geom,pairs,conditional,thermal,gauge,lastAbsoluteRow:old}));
