import assert from "node:assert/strict";
const near=(a,b,e=1e-8)=>assert.ok(Math.abs(a-b)<e,[a,b].join(" vs "));
const endpoints=[[0,1],[1,2],[3,2],[0,3]];
const n=[1,1,-1,-1],I=[1,4,2,3],prod=n.map((v,i)=>v*I[i]);
const coeff=f=>prod.reduce((v,p,e)=>v+p*(f[endpoints[e][0]]+f[endpoints[e][1]]),0);
assert.equal(prod.reduce((a,b)=>a+b,0),0);
assert.deepEqual([0,1,2,3].map(k=>coeff([0,1,2,3].map(j=>j===k?1:0))),[-2,5,2,-5]);
assert.equal(coeff([1,1,1,1]),0);
let affine=0;
for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++)for(let c=-9;c<=9;c++){
 const f=[a,a+b,a+b+c,a+c];
 assert.equal(coeff(f),7*b-3*c);
 assert.equal(coeff(f.map(x=>x+25)),coeff(f));
 affine++;
}
// Independent canonical ODE of the retained harmonic, in slow time.
const evolve=(eps,pn,dt,sN=.36)=>{
 let [phi,y]=[0,1],t0=0,acc=0;
 const rhs=(p,q)=>[q,-8*Math.sin(p)];
 const add=(p,q,h)=>[p[0]+h*q[0],p[1]+h*q[1]];
 const mark=(p,q)=>-((pn+eps*q/4))*Math.sin(p);
 for(let k=0;k<Math.round(sN/dt);k++){
  const m=[phi,y], d1=rhs(...m),d2=rhs(...add(m,d1,dt/2)),d3=rhs(...add(m,d2,dt/2)),d4=rhs(...add(m,d3,dt));
  const z=[phi+dt*(d1[0]+2*d2[0]+2*d3[0]+d4[0])/6,y+dt*(d1[1]+2*d2[1]+2*d3[1]+d4[1])/6];
  const sd1=mark(phi,y),sd2=mark(...add(m,d1,dt/2)),sd3=mark(...add(m,d2,dt/2)),sd4=mark(...add(m,d3,dt));
  acc+=dt*(sd1+2*sd2+2*sd3+sd4)/6;
  [phi,y]=z;t0+=dt;
 }
 const energy=.5*y*y-8*Math.cos(phi);
 return {phi,y,energy,acc,t0};
};
let units=0;
for(const eps of [0,1/8,1/16,1/32,1/64,1/128])for(const pn of [-5,-2,0,2,5]){
 const p=evolve(eps,pn,1/1000),q=evolve(eps,pn,1/2000);
 near(p.energy,-7.5,1e-10);
 near(p.acc,q.acc,1e-10);
 near(p.acc,pn/8*(p.y-1)+eps/64*(p.y*p.y-1),1e-10);
 if(eps===0&&pn!==0)assert.ok(Math.abs(p.acc)>.03);
 if(eps===0&&pn===0)assert.equal(p.acc,0);
 units++;
}
let annuli=0;
for(const offset of [0,.005,.2,1,2,10,50])for(const c of [0,.1,.4,1,2,10])for(const d of [.0001,.001,.01,.1,1]){
 const area=Math.PI*(Math.max(0,(c+d)**2-offset**2)-Math.max(0,Math.max(c-d,0)**2-offset**2));
 const weight=(2+2*c)**4;assert.ok(area*weight<=4*Math.PI*d*(c+d)*weight+1e-8);annuli++;
}
let balances=0,tails=0,bands=0;
for(let a=0;a<25;a++)for(let b=0;b<25;b++){
 const l=2**-a,z=2**-b,T=1/Math.max(l,Math.sqrt(z)),bound=Math.sqrt(l+Math.sqrt(z));
 assert.ok(T>=1&&l*Math.sqrt(T)<=bound&&z*T**1.5<=bound+1e-12&&1/Math.sqrt(T)<=bound);
 balances++;
}
for(const e of [.001,.01,.1,1])for(const delta of [.1,.3,1])for(const R of [2,5,10,30]){
 const z=e*e, u=Array.from({length:10},(_,i)=>e*(delta+(R-delta)*i/9));
 const S=u.map((x,i)=>i+1), D=S.map((s,i)=>s*u[i]**2/z**2),sum=a=>a.reduce((x,y)=>x+y,0);
 assert.ok(z/R**2*sum(D)<=sum(S)+1e-9);
 assert.ok(sum(S)<=z/delta**2*sum(D)+1e-9);bands++;
}
for(const R of [2,3,5,20,100])for(const m of [2,3,4,5,6]){
 let t=0;for(let j=0;j<30;j++){const v=R*2**j;t+=v**(-2*m)*(1+2*v)}
 assert.ok(t<4*R**(1-2*m));tails++;
}
console.log({affine,units,annuli,balances,bands,tails});
