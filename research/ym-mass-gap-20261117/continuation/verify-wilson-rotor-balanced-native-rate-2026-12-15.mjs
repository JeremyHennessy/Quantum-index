// Node verification of the actual compact-square coefficients and joined thermal source.
const check=(ok,s)=>{if(!ok)throw Error(JSON.stringify(s))};
function coefficients(b,m,Q=1536){
 const sums=Array(m).fill(0), dots=Array(m).fill(0);let mass=0, eh=0;
 for(let k=0;k<Q;k++){
  const t=Math.PI*(k+.5)/Q,h=2*Math.sin(t/2)**2,f=Math.exp(-b*h)*Math.sin(t),w=f*Math.sin(t);
  mass+=w;eh+=h*w;
  for(let n=1;n<=m;n++){const v=f*Math.sin(n*t)/n;sums[n-1]+=v;dots[n-1]+=v*h;}
 }
 const r=sums.map(x=>x/mass), beta=r.map((x,i)=>b*(x*eh-dots[i])/mass);
 return [r.map(x=>x**4),r.map((x,i)=>4*x**3*beta[i])];
}
const mat=(m,f)=>Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>f(i,j)));
const tr=m=>m.reduce((v,row,i)=>v+row[i],0);
const eye=m=>mat(m,(i,j)=>+(i===j));
const mul=(a,b)=>mat(a.length,(i,j)=>a[i].reduce((s,z,k)=>s+z*b[k][j],0));
const norm=a=>Math.hypot(...a.flat());
const power=(a,k)=>{let r=eye(a.length);while(k){if(k%2)r=mul(r,a);k=Math.floor(k/2);if(k)a=mul(a,a);}return r;};
function exp(x,v){
 let s=eye(v.length),t=eye(v.length);for(let n=1;n<=16;n++){t=mul(t,v).map(r=>r.map(e=>x*e/n));s=mat(v.length,(i,j)=>s[i][j]+t[i][j]);}return s;
}
let kinetic=0, shifts=0, estimates=[0,0], actual=[];
for(const b of [1,4,16,64,256,1024]){
 const [K,D]=coefficients(b,210);
 for(let i=1;i<K.length;i++){
  const e=1-K[i];check(e>0,["nonzero defect",i,b]);const z=Math.abs(D[i]-e)/(e*e);
  check(z<5,["quadratic defect",i,b,z]);estimates[0]=Math.max(estimates[0],z);kinetic++;
  const q=Math.abs(K[i]-K[i-1])/(Math.sqrt((1-K[i-1])/b)+1/b);
  check(q<8,["adjacent difference",i,b,q]);estimates[1]=Math.max(estimates[1],q);shifts++;
 }
}
function rotor(B,N,eps,g,m){
 const a=B/N,b=2/(a*eps**2), [K,D]=coefficients(b,m);
 const V=mat(m,(i,j)=>Math.abs(i-j)===1?.5:0), A=exp(a*g/2,V);
 const sandwich=d=>mul(A,mul(mat(m,(i,j)=>i===j?d[i]:0),A));
 const T=sandwich(K), J0=sandwich(D), VT=mul(V,T), TV=mul(T,V), Z=tr(power(T,N)), H=power(T,N/2-1);
 const J=mat(m,(i,j)=>J0[i][j]/a-g*(VT[i][j]+TV[i][j])/2);
 const R=mat(m,(i,j)=>J[i][j]-(+(i===j)-T[i][j])/a);
 const Rn=norm(mul(H,R))/Math.sqrt(Z), U=mat(m,(i,j)=>g*(VT[i][j]+TV[i][j])/2);
 const tU=mul(T,U),Ut=mul(U,T);
 const contrast=norm(mul(H,mat(m,(i,j)=>tU[i][j]-Ut[i][j])))/(Math.sqrt(Z)*a);
 return [Rn,contrast];
}
for(const [B,eps,g] of [[1,.7,.8],[1.5,1.1,1.25],[2,.85,1.8]]){
 let prev;
 for(const N of [16,32,64,128]){
  const a=B/N,p=rotor(B,N,eps,g,32),q=rotor(B,N,eps,g,40);
  check(p.every((z,i)=>Math.abs(z-q[i])<1e-8),["truncation",B,N,p,q]);
  check(p[0]>0&&p[1]>.03,["native defect or mismatched contrast",B,N,p]);
  if(prev)check(prev/p[0]>1.55&&prev/p[0]<2.6,["refinement slope",N,p[0],prev]);
  actual.push([B,N,p[0]/a,p[1]]);prev=p[0];
 }
}
console.log(JSON.stringify({kinetic,shifts,estimates,actual}));
