// Finite positive two-position controls, not an SU(2) simulation.
// Reproduce with Node: node verify-native-finite-magnetic-rare-matching.mjs
const add=(A,B)=>A.map((x,i)=>x+B[i]), sc=(x,A)=>A.map(v=>x*v);
const tr=A=>[A[0],A[2],A[1],A[3]], dot=(A,B)=>A.reduce((s,x,i)=>s+x*B[i],0);
const mm=(A,B)=>[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]];
const pow=(A,k)=>{let B=[1,0,0,1];while(k-->0)B=mm(B,A);return B;};
const diag=(a,b)=>[a,0,0,b], norm=A=>Math.sqrt(dot(A,A)), trace=A=>A[0]+A[3];
const trans=(U,A)=>mm(mm(tr(U),A),U);
const cs=(x,y)=>Math.abs(x-y)<=2e-6*Math.max(1,Math.abs(x),Math.abs(y));
const eq=(x,y,lab)=>{if(!cs(x,y))throw Error(lab+": "+x+" != "+y);};
const le=(x,y,lab)=>{if(x>y+2e-8*Math.max(1,Math.abs(x),Math.abs(y)))throw Error(lab+": "+x+" > "+y);};
function eig(T){const [a,b,,d]=T, t=.5*Math.atan2(2*b,a-d), U=[Math.cos(t),-Math.sin(t),Math.sin(t),Math.cos(t)];return [U,trans(U,T)];}
function model(T0,V,M,N,l,r,h,s,delta,xi) {
  const J=diag(Math.exp(s*V[0]/2),Math.exp(s*V[1]/2));
  const T=mm(mm(J,T0),J), W=diag(...V), D=pow(T,N), Z=trace(D);
  const m=N/2; if(l+r+1!==m)throw Error("body placement");
  const B=T.map((v,i)=>v*M[i]);
  const z=sc(1/Math.sqrt(Z),mm(mm(pow(T,l),B),pow(T,r)));
  const [U,D0]=eig(T), a=D0[0], b=D0[3];
  if(!(a>b&&b>0))throw Error("nonpositive control");
  const n=trans(U,z), WW=trans(U,W), H=h*Math.log(a/b), w=[0,H,-H,0];
  const q=w.map(x=>Math.tanh(x/2)), phi=q.map(x=>delta**2/((x-xi)**2+delta**2));
  const value=dot(n,n.map((v,i)=>v*phi[i]));
  const filt=(u,A)=>A.map((v,i)=>v*Math.exp(u*w[i])/(1+Math.exp(w[i])));
  const Qprime=A=>{let G=[0,0,0,0];for(let j=0;j<=h;j++){
    const Y=filt(1-j/h,A), C=add(mm(WW,Y),sc(-1,mm(Y,WW)));
    G=add(G,sc(j===0||j===h?1:2,filt(j/h,C)));
  }return G;};
  // Exact half-chain enumeration with a conditionally correlated score.
  const mean=m*(D[0]*V[0]+D[3]*V[1])/Z, tm=pow(T,m);
  let zd=[0,0,0,0], mass=0, fourth=0, scoreEnergy=0, outside=0;
  for(let b=0;b<(1<<(m+1));b++){
    const x=Array.from({length:m+1},(_,i)=>(b>>i)&1);
    const j=2*x[0]+x[m];let a=1;
    for(let i=0;i<m;i++)a*=T[2*x[i]+x[i+1]];
    const f=M[2*x[l]+x[l+1]], score=x.reduce((y,k,i)=>y+V[k]*(i===0||i===m?.5:1),0);
    zd[j]+=a*f*(score-mean)/Math.sqrt(Z);
    const prob=a*tm[j]/Z;mass+=prob;fourth+=prob*f**4;scoreEnergy+=prob*(f*(score-mean))**2;
    if(x.includes(1))outside+=prob*f*f;
  }
  eq(mass,1,"half-law mass");
  le(norm(zd),Math.sqrt(scoreEnergy),"source-packet Jensen");
  return {z,zd,n,q,phi,Qprime,value,clockValue:null,Z,pi:D[3]/Z,Ms:Math.pow(fourth,.25),U,scoreEnergy,outside};
}
const diff=(x,y,d,c)=>x===y?-2*d*d*(x-c)/(((x-c)**2+d*d)**2):
   -d*d*(x+y-2*c)/(((x-c)**2+d*d)*((y-c)**2+d*d));
function clock(p,d,c){
  const Rr=p.q.map(x=>(x-c)/((x-c)**2+d*d)), Ri=p.q.map(x=>d/((x-c)**2+d*d));
  const a=p.n.map((v,i)=>v*Rr[i]), b=p.n.map((v,i)=>v*Ri[i]);
  const product=-d*(dot(a,p.Qprime(b))+dot(b,p.Qprime(a)));
  let fromDifferences=0;
  for(let j=0;j<4;j++){
    const u=p.Qprime(Array.from({length:4},(_,i)=>+(i===j)));
    for(let i=0;i<4;i++)fromDifferences+=p.n[i]*p.n[j]*diff(p.q[i],p.q[j],d,c)*u[i];
  }
  eq(product,fromDifferences,"double resolvent vs divided differences");
  return product;
}
let analytic=0, guarded=0, rare=0, hard=0, spectator=0, sharp=0;
const M=[.47,-.75,.32,-.13];
for(const N of [8,10,12])for(const h of [1,2])for(const l of [1,2]){
  const r=N/2-l-1;
  for(const j of [0,1,2,3])for(const d of [.04,.13,.31])for(const c of [-.22,.1,.67]){
    const T=[.91+.01*j,.021*(1+j),.021*(1+j),.64-.025*j], V=[.02,-.08-.04*j], s=.17+j*.08;
    const status=model(T,V,M,N,l,r,h,s,d,c);
    const fun=t=>model(T,V,M,N,l,r,h,t,d,c);
    const L=fun(s-1e-6),R=fun(s+1e-6), v=clock(status,d,c);
    status.zd.forEach((x,i)=>eq(x,(R.z[i]-L.z[i])/2e-6,"independent packet derivative"));
    const total=v+2*dot(trans(status.U,status.zd),status.n.map((v,i)=>v*status.phi[i]));
    eq(total,(R.value-L.value)/2e-6,"independent complete Lorentzian derivative");
    analytic++;
    for(const g of [0,.5,1,2*Math.min(l,r)]){
      const gN=g/N, Dp=g===0?Math.max(...V.map(Math.abs)):
        ((1-status.pi)*Math.abs(V[0])**(1/gN)+status.pi*Math.abs(V[1])**(1/gN))**gN;
      le(Math.abs(v),4*h*(2*(1+Math.SQRT2*Math.PI))**(4*gN)*Dp*status.Ms**2/d,"guarded same-period clock debit");
      guarded++;
    }
    // Decoupled spectator: common positive transfer factors, possibly tiny.
    const sx=.0017, sy=.37, Zs=sx**N+sy**N;
    let f=0;
    for(const k of [sx,sy]){
      const ww=status.q.map(q=>{const z=(1+q)/(1-q); const zH=k**h;
        return ((zH*z-zH)/(zH*z+zH)-c)**2;
      });
      f+=k**N/Zs*dot(status.n,status.n.map((n,i)=>n*d*d/(d*d+ww[i])));
    }
    eq(f,status.value,"normalized independent spectator");
    spectator++;
  }
}
for(const epsilon of [.001,.009,.024,.044])for(const t of [.001,.05,.3,1,3,9]){
  for(const d of [.03,.11,.3]){
    const T=[1,epsilon,epsilon,.37],V=[0,-2.5],N=12,l=2,r=3,h=2,c=.19;
    const u=model(T,V,M,N,l,r,h,0,d,c);
    const v=model(T,V,M,N,l,r,h,t,d,c);
    const rho=1-N*u.pi;
    if(rho<=0)throw Error("not rare");
    le(rho,u.Z===0?0:v.Z/u.Z,"one-sided partition");
    le(v.pi,u.pi*Math.exp(-2.5*t)/rho,"exponential one-sided slice rarity");
    le(norm(add(v.z,sc(-1,u.z))),(rho**(-.5)-1)*norm(u.z)+Math.sqrt(u.outside/rho),"finite matched-source bound");
    le(v.Ms,u.Ms/rho**.25,"original fourth budget");
    const g=2*Math.min(l,r), k=g/N;
    const SZ=((rho**(-.5)-1)*norm(u.z)+Math.sqrt(u.outside/rho))*(norm(v.z)+norm(u.z));
    // The finite theorem uses the exact integral of the moving-source score;
    // a T-independent but looser direct bound via both finite sources is not
    // substituted for it. Check the actual split along the path numerically.
    let integZ=0, integClock=0, integLength=0, previous=null;
    for(let m=0;m<=30;m++){
      const P=model(T,V,M,N,l,r,h,t*m/30,d,c);
      const v0=2*norm(P.z)*norm(P.zd), v1=Math.abs(clock(P,d,c));
      if(previous){integZ+=(previous[0]+v0)/2*t/30;integClock+=(previous[1]+v1)/2*t/30;integLength+=(previous[2]+norm(P.zd))/2*t/30;}
      previous=[v0,v1,norm(P.zd)];
    }
    const C=4*h*(2*(1+Math.SQRT2*Math.PI))**(4*k)*(u.pi/rho)**k*u.Ms**2/(Math.sqrt(rho)*d*k);
    const budget=C*(-Math.expm1(-2.5*t*k));
    const path=(rho**(-.5)-1)*u.Ms+(1+Math.exp(-1)+.5*Math.sqrt(Math.log(N)))*Math.sqrt(u.outside/rho);
    le(integLength,1.015*path+2e-6,"strength-independent source length");
    const atHard=M[0]**2*d*d/(c*c+d*d), atLarge=model(T,V,M,N,l,r,h,12,d,c);
    eq(atHard,atLarge.value,"exact hard-complement positive transfer");
    le(Math.abs(atHard-u.value),C+2*u.Ms*path/Math.sqrt(rho),"hard spectral comparison");
    hard++;
    le(integClock,budget,"one-sided finite clock price");
    le(Math.abs(v.value-u.value),1.015*(integZ+integClock)+2e-6,"full finite response integral");
    if(!Number.isFinite(SZ))throw Error("nonfinite packet bound");
    rare++;
  }
}
for(const d of [.01,.001,.0001,.00001]){
  const T=[.93,.09,.09,.57], V=[.2,-.4],N=8,l=1,r=2,h=2;
  const p=model(T,V,M,N,l,r,h,0,d,0), c=p.q[1]-d;
  const datum=model(T,V,M,N,l,r,h,0,d,c);
  // Nonzero response at the resonant direction, where Lorentzian slope is 1/(2 delta).
  if(!(Math.abs(d*clock(datum,d,c))>.00005))throw Error("no inverse-width clock response");
  sharp++;
}
console.log(JSON.stringify({analytic,guarded,rare,hard,spectator,sharp}));
