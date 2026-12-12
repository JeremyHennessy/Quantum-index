// Independent compact spatial force and real-time Floquet fixtures; not a quantum simulation.
const ok=(x,m)=>{if(!x)throw Error(m);},eq=(x,y,e=1e-8)=>ok(Math.abs(x-y)<=e*(1+Math.abs(x)+Math.abs(y)),x+" "+y);
const qm=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=a=>[a[0],-a[1],-a[2],-a[3]], Q=[1,2,3].map(i=>[0,1,2,3].map(j=>i===j?1:0));
let plaquettes=0,forces=0,monos=0,convergence=0,stepChecks=0;
for(const L of [4,5,6])for(let seed=1;seed<=3;seed++){
 const wrap=z=>(z+L)%L, k=(x,d)=>[...x.map(wrap),d].join(","), shift=(x,i)=>x.map((v,j)=>v+(i===j));
 const link=new Map(),force=new Map();
 const qs=[0,1].map(a=>Array.from({length:L},(_,z)=>0.45*Math.sin(seed+a/3+0.6*z)+0.16*(z%2)));
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let d=0;d<3;d++){
  const a=d<2?qs[d][z]:0,key=k([x,y,z],d);
  link.set(key,[Math.cos(a),...Q[d].slice(1).map(w=>w*Math.sin(a))]);force.set(key,[0,0,0]);
 }
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const a=[x,y,z], keys=[k(a,i),k(shift(a,i),j),k(shift(a,j),i),k(a,j)];
  const ops=keys.map((key,l)=>l<2?link.get(key):inv(link.get(key)));
  const h=1-ops.reduce(qm,[1,0,0,0])[0];
  const expected=j===1?2*Math.sin(qs[0][z])**2*Math.sin(qs[1][z])**2:1-Math.cos(qs[i][wrap(z+1)]-qs[i][z]);
  eq(h,expected);plaquettes++;
  for(let i=0;i<4;i++)for(let v=0;v<3;v++){
   let d=ops.slice();
   d[i]=i<2?qm(Q[v],d[i]):qm(d[i],Q[v].map(x=>-x));
   force.get(keys[i])[v]-=d.reduce(qm,[1,0,0,0])[0];
  }
 }
 for(const [key,f] of force){
  const [x,y,z,i]=key.split(",").map(Number);
  const a=i<2?qs[i][z]:0, b=i<2?qs[1-i][z]:0;
  const reduced=i<2?2*Math.sin(2*a)*Math.sin(b)**2+Math.sin(a-qs[i][wrap(z-1)])+Math.sin(a-qs[i][wrap(z+1)]):0;
  for(let j=0;j<3;j++){eq(f[j],j===i?reduced:0);forces++;}
 }
}
const SA=(A,u)=>A?Math.sin(A*u)/A:u;
function period(a){
 const n=32768;
 let z=0;for(let i=0;i<n;i++){
   const th=(i+0.5)*Math.PI/(2*n),u=Math.sin(th);
   z+=Math.cos(th)/Math.sqrt(2*(SA(a,1)**4-SA(a,u)**4));
 }
 return z*4*Math.PI/(2*n);
}
function evolve(a,b,N){
 const P=period(a),dt=P/N;
 function rhs(x){const S=SA(a,x[0]);const k=4*S*S-b;return [x[1],-4*S**3*Math.cos(a*x[0]),x[3],k*x[2],x[5],k*x[4]];}
 let x=[1,0,1,0,0,1];
 const add=(x,y,t)=>x.map((v,i)=>v+t*y[i]);
 for(let i=0;i<N;i++){
  const q=rhs(x),w=rhs(add(x,q,dt/2)),e=rhs(add(x,w,dt/2)),r=rhs(add(x,e,dt));
  x=x.map((v,i)=>v+dt*(q[i]+2*w[i]+2*e[i]+r[i])/6);
 }
 eq(x[0],1,1e-6);eq(x[1],0,1e-6);
 eq(x[2]*x[5]-x[3]*x[4],1,1e-7);
 return {P,trace:x[2]+x[5]};
}
for(const a of [0,1/512,1/64,1/16,1/4,1/2])for(const b of [0,1/2048,1/1024,1/512,1/256]){
 const r=evolve(a,b,8192);
 ok(r.P>=2&&r.P<=8&&r.trace>2.25,"Floquet check");monos++;
 if(a>0&&a<0.1){const z=evolve(0,b,8192);ok(Math.abs(r.trace-z.trace)<1e4*a*a&&Math.abs(r.P-z.P)<10*a*a,"second-order compact limit");convergence++;}
}
for(const L of [8,16,32,64,128,512])for(let k=1;k<4;k++){
 const th=2*Math.PI*k/L, lam=4*Math.sin(th/2)**2;
 for(let i=0;i<L;i++){const f=j=>Math.cos(th*j);eq(2*f(i)-f(i+1)-f(i-1),lam*f(i));stepChecks++;}
}
console.log(JSON.stringify({plaquettes,forces,monos,convergence,stepChecks}));