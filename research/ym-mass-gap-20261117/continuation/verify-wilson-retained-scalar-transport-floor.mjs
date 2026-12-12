// Actual compact-quaternion geometry with finite analytic and quadrature controls.
const add=(a,b)=>a.map((v,i)=>v+b[i]), scale=(a,s)=>a.map(v=>v*s);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.sqrt(dot(a,a));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const one=[1,0,0,0], zero=[0,0,0],bar=a=>[a[0],-a[1],-a[2],-a[3]];
const mul=(A,B)=>{const a=A.slice(1),b=B.slice(1);return [A[0]*B[0]-dot(a,b),...add(add(scale(b,A[0]),scale(a,B[0])),cross(a,b))]};
const exp=a=>{const n=norm(a);return n?[Math.cos(n),...scale(a,Math.sin(n)/n)]:one.slice()};
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
const N=5,D=4, verts=[], edges=[], key=(x,k)=>x.join("")+":"+k, inc=(x,k)=>x.map((v,j)=>v+(k===j?1:0));
const collect=(x,k)=>{if(k===D){verts.push(x);return}for(let j=0;j<N;j++)collect([...x,j],k+1)};
collect([],0);
const parent=x=>{const p=x.findLastIndex(v=>v>0);return p<0?null:[x.map((v,j)=>v-(p===j?1:0)),p]};
const byKey=new Map();
for(const x of verts)for(let k=0;k<D;k++)if(x[k]+1<N){
 const e={x,k,id:key(x,k),y:inc(x,k),tree:x.slice(k+1).every(v=>v===0),faces:[]};byKey.set(e.id,e);edges.push(e);
}
const faces=[], byFace=new Map();
for(const x of verts)for(let i=0;i<D;i++)for(let j=i+1;j<D;j++)if(x[i]+1<N&&x[j]+1<N){
 const f={x,i,j,es:[[key(x,i),1],[key(inc(x,i),j),1],[key(inc(x,j),i),-1],[key(x,j),-1]]};
 faces.push(f);byFace.set(x.join("")+":"+i+j,f);
 for(const [eid,sign] of f.es)byKey.get(eid).faces.push([f,sign]);
}
const loop=(f,U)=>f.es.reduce((p,[e,s])=>mul(p,s>0?U.get(e):bar(U.get(e))),one);
const action=U=>faces.reduce((s,f)=>s+.5*norm(add(loop(f,U),[-1,0,0,0]))**2,0);
const B=new Map([["01",[.45,-.17,.14]],["02",[.06,.61,-.13]],["03",[-.15,.06,.2]],
                 ["12",[.7,.08,.31]],["13",[.12,-.21,.13]],["23",[-.08,.24,.3]]]);
const flux=(i,j)=>i<j?B.get(""+i+j):i>j?scale(B.get(""+j+i),-1):zero;
const radial=(x,k)=>scale(x.reduce((a,v,j)=>add(a,scale(flux(j,k),v)),zero),.5);
const H=new Map();
const acc=x=>{const id=x.join("");if(!H.has(id)){const p=parent(x);H.set(id,p?add(acc(p[0]),radial(...p)):zero)}return H.get(id)};
const L=new Map(edges.map(e=>[e.id,add(add(acc(e.x),radial(e.x,e.k)),scale(acc(e.y),-1))]));
for(const e of edges)if(e.tree)check(norm(L.get(e.id))<1e-14,"tree tangent");
const g=new Map(verts.map((x,i)=>[x.join(""),i?exp([.2*Math.sin(i),.3*Math.cos(2*i),.22*Math.cos(3*i)]):one]));
const gauge=(U,G)=>new Map(edges.map(e=>[e.id,mul(mul(G.get(e.x.join("")),U.get(e.id)),bar(G.get(e.y.join(""))))]));
const treeGauge=U=>{
 const G=new Map(), rec=x=>{const k=x.join("");if(!G.has(k)){const p=parent(x);G.set(k,p?mul(rec(p[0]),U.get(key(...p))):one)}return G.get(k)};
 verts.forEach(rec);return G;
};
const at=(x,i,j)=>byFace.get(x.join("")+":"+i+j);
const marks=[];
for(let i=0;i<D;i++)for(let j=i+1;j<D;j++)marks.push([at([1,1,1,1],i,j),1]);
marks.push([at([1,1,1,1],1,2),1.32],[at([2,1,1,1],1,2),-1.32],
           [at([1,1,1,1],0,3),-.75],[at([1,2,1,1],0,3),.75]);
const mark=U=>marks.reduce((s,[f,w])=>s+w*(1-loop(f,U)[0]),0);
const q=marks.reduce((s,[f,w])=>s+.5*w*norm(flux(f.i,f.j))**2,0);
check(q>.1,"coherent curvature");
const staple=(e,U)=>e.faces.reduce((b,[f,sg])=>{
 const j=f.es.findIndex(([id])=>id===e.id),leg=f.es.slice(j+1).concat(f.es.slice(0,j));
 const R=leg.reduce((p,[id,s])=>mul(p,s>0?U.get(id):bar(U.get(id))),one);
 return add(b,sg>0?bar(R):R);
},[0,0,0,0]);
// Haar scalar expectation via x = (beta*rho)(1-q0) = u^2.
function mean(k) {
 if(k===0)return 0;
 const n=320,h=Math.min(10,Math.sqrt(2*k))/n;
 let z=0,s=0;
 for(let i=1;i<n;i++){
  const u=i*h,w=(i%2?4:2)*u*u*Math.sqrt(Math.max(0,2-u*u/k))*Math.exp(-u*u);
  z+=w;s+=w*u*u;
 }
 return 1-s/(k*z);
}
const fill=(U,I,beta,thermal)=>{
 const V=new Map(U);
 for(const id of I){
  const B=staple(byKey.get(id),U),r=norm(B);
  V.set(id,scale(B,(thermal?mean(beta*r):1)/r));
 }
 return V;
};
const basis=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
function deriv(f,U,e,a) {
 let p=one;
 for(const [id,s] of f.es) {
  const u=U.get(id);
  const v=id===e?(s>0?mul(a,u):scale(mul(bar(u),a),-1)):s>0?u:bar(u);
  p=mul(p,v);
 }
 return -p[0];
}
const contactFace=at([1,1,1,1],0,2);
const drift=U=>contactFace.es.reduce((s,[e])=>s+basis.reduce((t,h)=>
 t+deriv(contactFace,U,e,h)*byKey.get(e).faces.reduce((p,[f])=>p+deriv(f,U,e,h),0),0),0);
function shift(U,I,k,beta) {
 const G=treeGauge(U),V=new Map(U);
 for(const e of edges)if(!e.tree&&!I.has(e.id)){
   const A=G.get(e.x.join("")),axis=exp(scale(L.get(e.id),k/Math.sqrt(beta)));
   V.set(e.id,mul(mul(mul(bar(A),axis),A),U.get(e.id)));
 }
 return V;
}
let cost=0,checks=0,contact=0,gaugeCases=0,maxError=0,maxInverseError=0;
for(let dir=0;dir<4;dir++)for(let parity=0;parity<2;parity++) {
 const I=new Set(edges.filter(e=>e.k===dir&&e.faces.length===6&&e.x.reduce((a,x,j)=>a+(j!==dir?x:0),0)%2===parity).map(e=>e.id));
 check(faces.every(f=>f.es.filter(([id])=>I.has(id)).length<=1),"face-disjoint fixture");
 for(const beta of [4096,16384,65536,262144]){
  const W=new Map(edges.map(e=>[e.id,exp(scale(L.get(e.id),1/Math.sqrt(beta)))])), M=fill(W,I,beta,false);
  check(Math.abs(beta*mark(M)-q)<2.5/Math.sqrt(beta),"mode coherent curvature");
  check(Math.abs(beta*drift(M))<55/Math.sqrt(beta),"bounded contact no coherent quadratic");contact++;
  for(const seed of [1,3,9]){
   const V=new Map(edges.map((e,j)=>[e.id,e.tree?one:exp([.4*Math.sin(j*seed+.3),.25*Math.cos(j*(seed+1)),.3*Math.cos(j*seed+.1)].map(y=>y/Math.sqrt(beta)))]));
   const U=gauge(V,g), G=treeGauge(U), C=gauge(U,G);
   check(Math.abs(action(U)-action(V))<1e-11,"gauge action");gaugeCases++;
   const plus=shift(U,I,1,beta),minus=shift(U,I,-1,beta);
   check(edges.filter(e=>e.tree).every(e=>U.get(e.id)===plus.get(e.id)),"tree exactly unchanged");
   const Ep=gauge(plus,G),Em=gauge(minus,G);
   const diff=beta*(mark(fill(Ep,I,beta,true))+mark(fill(Em,I,beta,true))-2*mark(fill(C,I,beta,true)));
   const err=Math.abs(diff-2*q);
   maxError=Math.max(err,maxError);check(err<18/Math.sqrt(beta),"compact symmetric transport "+[dir,parity,seed,beta,err]);
   const reverted=shift(plus,I,-1,beta),inv=Math.max(...edges.map(e=>norm(add(U.get(e.id),scale(reverted.get(e.id),-1)))));
   maxInverseError=Math.max(maxInverseError,inv);check(inv<2e-14,"inverse Haar map "+inv);
   const db=beta*Math.max(Math.abs(action(Ep)-action(C)),Math.abs(action(Em)-action(C)));
   cost=Math.max(cost,db);check(db<1e4,"bounded action debit");checks++;
  }
 }
}
console.log({checks,contact,gaugeCases,cost,maxError,maxInverseError,quadraticTarget:2*q});
