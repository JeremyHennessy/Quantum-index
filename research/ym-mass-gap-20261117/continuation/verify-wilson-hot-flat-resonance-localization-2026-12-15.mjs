let checks=0;const ok=(b,m)=>{if(!b)throw Error(m);checks++};
for(const L of [8,12]){
 const A=[0,1,2],mv=(x,i,d=1)=>x.map((a,j)=>i===j?(a+d+L)%L:a);
 const E=(x,i)=>x.join(',')+':'+i;
 const sq=(x,i,j)=>[E(x,i),E(mv(x,i),j),E(mv(x,j),i),E(x,j)];
 const p=new Set(sq([0,0,0],0,1));
 for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++)for(const i of A)for(const j of A.filter(y=>y>i)){
  const x=[a,b,c],Q=sq(x,i,j);if(Q.every(e=>p.has(e)))continue;
  const k=A.find(v=>v!==i&&v!==j);
  for(const e of Q.filter(v=>!p.has(v))){
   const [root,dir]=e.split(':'),z=root.split(',').map(Number),n=+dir;
   const found=[sq(z,n,k),sq(mv(z,k,-1),n,k)].find(W=>W.filter(f=>Q.includes(f)).length===1&&W.every(f=>!p.has(f)));
   ok(Boolean(found),'outside witness');
  }
 }
}
const F=(k,h,n=24000)=>{let theta=0,weight=0;const d=2*Math.PI/n, times=[],cos=[];
 for(let j=0;j<n;j++){theta=(j+.5)*d;const dt=d/Math.sqrt(2*(h+k*Math.cos(theta)));
 times.push(weight+.5*dt);cos.push([Math.cos(theta),dt]);weight+=dt;}
 const coeff=cos.reduce((a,[x,dt],j)=>a+x*Math.cos(2*Math.PI*times[j]/weight)*dt,0)/weight;
 return [2*Math.PI/weight,coeff];};
for(const k of [1,4,8]){let prior=0;for(const y of [.00001,.0001,.001,.01,.1,1,4,20,80]){
 const [v,c]=F(k,k+y);ok(v>prior,'strict period ordering');ok(c>0,'rotating cosine fundamental');prior=v;
}}
for(const z of [1e-4,1e-8,1e-16,1e-24]){const e=Math.sqrt(z);ok(Math.abs((2*z)**2*e/(4*z**2.5)-1)<1e-12,'signed weight units');}
console.log(checks+" geometry and frequency checks passed");