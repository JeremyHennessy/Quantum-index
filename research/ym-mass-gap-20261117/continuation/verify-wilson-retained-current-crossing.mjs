// Node 20+: node verify-wilson-retained-current-crossing.mjs
const fail = message => {throw Error(message)};
const ck = (ok,m) => {if(!ok)fail(m)};
const eq=(a,b,m,tol=2e-9)=>ck(Math.abs(a-b)<=tol*(1+Math.abs(a)+Math.abs(b)),m+": "+a+" vs "+b);
const add=(a,b,c=1)=>a.map((r,i)=>r.map((x,j)=>x+c*b[i][j]));
const sc=(a,c)=>a.map(r=>r.map(x=>x*c));
const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const mv=(a,u)=>a.map(r=>r.reduce((s,x,j)=>s+x*u[j],0));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const mm=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0)));
const diag=d=>d.map((x,i)=>d.map((_,j)=>i===j?x:0));
const quad=(a,b)=>dot(b,mv(a,b));
const normSq=a=>dot(a,a);
function expm(a,t){
  const row=Math.max(...a.map(r=>r.reduce((s,x)=>s+Math.abs(x),0)));
  const n=Math.max(0,Math.ceil(Math.log2(1+4*row*t)));
  const z=sc(a,-t/2**n);let e=id(a.length),term=e;
  for(let k=1;k<=18;k++){term=sc(mm(term,z),1/k);e=add(e,term)}
  for(let k=0;k<n;k++)e=mm(e,e);
  return e;
}
let seed=28721;
const ru=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
let nCircle=0,nMatrices=0,nDebits=0,nFourier=0;

for(const beta of [1,2,4,8])for(const g of [-1.1,-0.2,0,0.5,1.4])for(const t of [-.6,0,.31]){
  let Z=0,b0=0,b1=0,b2=0,eq1=0,eq2=0,UL=0,L4=0,U4=0,Y2=0;
  const pts=1024;
  for(let i=0;i<pts;i++){
    const x=2*Math.PI*i/pts, S=g*Math.cos(x)+.17*Math.sin(2*x);
    const Sp=-g*Math.sin(x)+.34*Math.cos(2*x);
    const Spp=-g*Math.cos(x)-.68*Math.sin(2*x);
    const w=Math.exp(-beta*S);
    const u=.3+Math.sin(x)+t*Math.cos(3*x), q=Math.cos(x)-3*t*Math.sin(3*x);
    const qp=-Math.sin(x)-9*t*Math.cos(3*x), qpp=-Math.cos(x)+27*t*Math.sin(3*x);
    const Au=-qp/beta+Sp*q, Aup=-qpp/beta+Spp*q+Sp*qp;
    Z+=w;b0+=w*q**4;b1+=w*beta*u*q*q*Au;b2+=w*2*u*q*q*qp;
    eq1-=w*q**3*Aup;eq2-=w*(3*q*q*qp*qp/beta+Spp*q**4);
    L4+=w*Au**4;U4+=w*u**4;Y2+=w*q*q*qp*qp;UL+=w*u*u*q*q;
  }
  eq(b0/Z,(b1-b2)/Z,"weighted scalar integration by parts");
  eq(eq1/Z,eq2/Z,"weighted vector heat identity");
  ck(b0/Z <= beta*(U4*L4/Z**2)**.25*Math.sqrt(b0/Z)+2*(U4/Z)**.25*(b0/Z)**.25*Math.sqrt(Y2/Z)+1e-11,"fourth moment comparison");
  ck(UL/Z<=(U4*b0)**.5/Z+1e-11,"source-product Hölder");nCircle++;
}

// Removing all long entries can give an actual negative eigenvector.
// The compensated matrix fixes it without assuming that any entry is positive.
const R0=Array.from({length:3},()=>[1,1,1]),W0=[1,-Math.SQRT2,1],H0=[[0,0,1],[0,0,0],[1,0,0]];
const B0=add(diag([1,0,1]),H0,-1);
ck(quad(add(R0,H0,-1),W0)<-.1,"uncompensated truncation counterexample");
ck(quad(add(R0,B0),W0)>=0,"compensated retains positivity");

for(let trial=0;trial<100;trial++){
  const n=8;
  const rs=Array.from({length:n},()=>0), near=rs.map(()=>rs.map(()=>0)), h=rs.map(()=>rs.map(()=>0));
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    if(j-i<=2)near[i][j]=near[j][i]=(ru()-.5)*.3;
    else if((i+j+trial)%3===0)h[i][j]=h[j][i]=(ru()-.5)*(trial%4===0?1.6:.08);
  }
  const rowH=h.map(r=>r.reduce((s,x)=>s+Math.abs(x),0));
  const rowN=near.map(r=>r.reduce((s,x)=>s+Math.abs(x),0));
  const A=add(add(near,h),diag(rowH.map((d,i)=>d+rowN[i]+(i%2?ru():0))));
  const D=diag(rowH), B=add(D,h,-1), P=add(A,B);
  const v=rs.map(()=>ru()-.5);
  const bv=quad(B,v);
  ck(bv>=-1e-12&&bv<=2*quad(D,v)+1e-12,"positive row compensation");
  ck(quad(P,v)>=quad(A,v)-1e-12,"form ordering");nMatrices++;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(Math.abs(i-j)>2)eq(P[i][j],0,"exact cut");
  const lam=(trial%11)/11, wt=rs.map((_,j)=>Math.exp(lam*j/2));
  const conj=dot(v.map((x,i)=>wt[i]*x),mv(P,v.map((x,i)=>x/wt[i])));
  ck(Math.abs(conj-quad(P,v))<=Math.max(...rowN)*(Math.cosh(lam)-1)*normSq(v)+1e-11,"weight form price");
  for(const t of [.085,.4,.95]){
    const a=mv(expm(A,t),v),p=mv(expm(P,t),v),w=a.map((x,i)=>x-p[i]);
    let debit=0;
    for(let j=0;j<=12;j++)debit+=(j===0||j===12?1:j%2?4:2)*quad(B,mv(expm(A,t*j/12),v));
    debit*=t/36;
    ck(normSq(w)<=debit+1e-8,"Duhamel positive debit");
    const wd=mv(A,a).map((x,i)=>-x+mv(P,p)[i]);
    ck(2*dot(w,wd)<=quad(B,a)+1e-10,"instantaneous debit");
    nDebits++;
  }
}

function modes(n,m,r){
  let all=0,late=0, j=Math.floor(n*r), cutoff=Math.log(n)**4;
  for(let k=-n/2;k<n/2;k++){
    const lam=4*n*n*Math.sin(Math.PI*k/n)**2+m*m;
    const x=Math.cos(2*Math.PI*k*j/n)/lam;
    all+=x;late+=x*Math.exp(-lam/cutoff);
  }
  return {all,late};
}
for(const [m,r] of [[.4,.25],[1,.375],[2,.125]]){
  const exact=Math.cosh(m*(.5-r))/(2*m*Math.sinh(m/2));
  let prev=Infinity;
  for(const n of [256,1024,4096,16384]){
    const {all,late}=modes(n,m,r);
    ck(Math.abs(all-exact)<3/n**2,"periodic lattice Green kernel");
    ck(Math.abs(all-late)<prev+1e-12,"late limit improves");
    ck(Math.abs(late-exact)<.005,"late kernel contains nonzero continuum value");
    prev=Math.abs(all-late);nFourier++;
  }
}
console.log(JSON.stringify({circleCases:nCircle,compensatedMatrices:nMatrices,matrixTimeDebits:nDebits,periodicFourierCases:nFourier,uncompensatedNegative:true}));
