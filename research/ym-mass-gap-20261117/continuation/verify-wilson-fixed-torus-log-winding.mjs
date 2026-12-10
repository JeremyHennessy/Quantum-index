// Exact integer and numerical identities supporting the fixed-torus proof. Run with node.
function test(){
const assert=(b,s)=>{if(!b)throw Error(s)};const scale=(x,a)=>x.map(t=>t*a);
const add=(a,b)=>a.map((t,i)=>t+b[i]);const norm=a=>Math.hypot(...a);
const dot=(x,y)=>x.reduce((s,t,i)=>s+t*y[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const conj=q=>[q[0],...scale(q.slice(1),-1)];
const mul=(a,b)=>{const v=a.slice(1),w=b.slice(1);return [a[0]*b[0]-dot(v,w),...add(add(scale(v,b[0]),scale(w,a[0])),cross(v,w))]};
const qu=v=>[Math.sqrt(1-dot(v,v)),...v];
let exact=0,orthogonality=0,relative=0,coordinates=0,noncollapse=0;
for(const dims of [[3,3,3,3],[3,3,4,5],[3,5,7,4],[5,4,6,3],[4,4,4,4]]){
 const V=dims.reduce((s,t)=>s*t,1),jump=(x,s)=>x.map((t,i)=>i===s?(t+1)%dims[i]:t),s=(x,i)=>+(x[i]===dims[i]-1);
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const μ=dims[i]*dims[j], A=(x,k)=>k===j?(-x[i])*dims[j]*s(x,j):k===i?x[j]:0;let sum=0,energy=0;
  for(let n=0;n<V;n++){
   let k=n,x=[];for(let l=0;l<4;l++){x[l]=k%dims[l];k=(k-x[l])/dims[l];}
   for(let u=0;u<4;u++)for(let v=u+1;v<4;v++){
    const d=A(jump(x,u),v)-A(x,v)-A(jump(x,v),u)+A(x,u);
    assert(d=== (u===i&&v===j?μ*s(x,i)*s(x,j)-1:0),'exact periodic seam curl split');
    if(u===i&&v===j){sum+=d;energy+=(μ*s(x,i)*s(x,j)-d)**2;}
    exact++;
   }
  }
  assert(sum===0&&energy===V,'explicit orthogonal harmonic projection');orthogonality++;
 }
}
for(const r of [.2,.03,.005,.0005])for(const d of [0,1e-12,1e-8,1e-5,.05])for(const a of [-.78,-.3,.1,.65,.95]){
 const v=[r,0,0],w=[a*r,d*r,-d*r],u=qu(v),p=qu(w),comm=mul(mul(mul(u,p),conj(u)),conj(p));
 const c=scale(cross(v,w),2),error=norm(add(comm.slice(1),scale(c,-1)));
 assert(error<=5*r*norm(c)+3e-16,'relative commutator linearization even on close alignments');relative++;
}
for(const beta of [1e4,1e8,1e16,1e32,1e64])for(const t of [.02,.08,.13,.2,.24])for(const a of [.12,.35,.81]){
 const r=beta**(-t),n=[1,0,0],k=Math.sqrt(beta)*r;
 const y=[0,.13,-.71],z=[0,.92,.25],b=-.27, v=add(scale(n,a*r),scale(y,1/k)),w=add(scale(n,b*r),scale(z,1/k));
 const scaled=scale(cross(v,w),Math.sqrt(beta));
 const lead=cross(n,add(scale(z,a),scale(y,-b)));
 const nonlinear=scale(cross(y,z),1/(Math.sqrt(beta)*r*r));
 assert(norm(add(scaled,scale(add(lead,nonlinear),-1)))<2e-15,'transverse blowup crossover');
 assert(Math.abs(dot(lead,nonlinear))<1e-15,'harmonic exponent orthogonality');coordinates++;
}
for(const x of [0,.04,.08,.1,.125,.19,.249,.25]){
 const lower=4*x,upper=1-lower; assert(lower>=0&&upper>=0&&Math.abs(lower+upper-1)<1e-15,'log-uniform split fractions');noncollapse++;
}
return {exact,orthogonality,relative,coordinates,noncollapse};}
console.log(JSON.stringify(test()));
