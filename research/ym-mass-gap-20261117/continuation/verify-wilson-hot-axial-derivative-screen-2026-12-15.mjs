// Deterministic finite geometry and periodic Gibbs integration checks; no Wilson spectrum.
const ck=(b,m)=>{if(!b)throw Error(m)};
let stars=0,chars=0,weights=0,ibp=0;
for(const L of [8,12]){
 const mod=x=>(x+L)%L,sites=Array.from({length:L**3},(_,n)=>[n%L,Math.floor(n/L)%L,Math.floor(n/L**2)]), k=(x,j)=>x.join(',')+':'+j,
 shift=(x,i)=>x.map((v,j)=>j===i?mod(v+1):v),f=x=>x.reduce((a,b,i)=>a+(i+1)*Math.sin(Math.PI*2*b/L),0);
 const by=new Map(),faces=[];
 for(const x of sites)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  let a=shift(x,i),b=shift(x,j),d=shift(a,j),e=[k(x,i),k(a,j),k(b,i),k(x,j)],v=[x,a,b,d].reduce((a,x)=>a+f(x),0)/4;
  let sign=e.reduce((a,id)=>{let [s,n]=id.split(':');return a+s.split(',').map(Number).slice(0,Number(n)).reduce((p,q)=>p+q,0)},0);
  ck(sign%2===1,'all-face flip');chars++;
  for(const id of e){let p=by.get(id)||[];p.push({e,v});by.set(id,p);}
  faces.push(e);
 }
 let debit=0,grad=0;
 for(const [id,p] of by){ck(p.length===4,'star size');stars++;
  let [ss,ii]=id.split(':'),x=ss.split(',').map(Number),y=shift(x,Number(ii)),a=(f(x)+f(y))/2;
  grad+=Math.abs(f(x)-f(y));for(const q of p){debit+=Math.abs(q.v-a);weights++}
 }
 ck(debit<=4*grad+1e-9,'stencil gradient accounting');
}
for(const z of [0.002,0.01,0.03,0.07])for(const t of [.1,.4,.7]){
 let Z=0,A=0,B=0,C=0,D=0;
 for(let i=0;i<64;i++)for(let j=0;j<64;j++){
  let x=2*Math.PI*i/64,y=2*Math.PI*j/64;
  // Two angular variables, interaction with nonconstant mixed Hessian.
  const P=Math.cos(x)+Math.cos(y)+t*Math.cos(x-y),F=-Math.sin(x)-t*Math.sin(x-y),G=-Math.sin(y)+t*Math.sin(x-y),H=t*Math.cos(x-y);
  let w=Math.exp(z*P); Z+=w;A+=w*F;B+=w*G;C+=w*F*G;D+=w*H;
 }
 ck(Math.abs(A/Z)<1e-12&&Math.abs(B/Z)<1e-12&&Math.abs((z*C+D)/Z)<1e-12,'periodic Hessian identity');ibp++;
}
console.log(JSON.stringify({stars,chars,weights,ibp}));
