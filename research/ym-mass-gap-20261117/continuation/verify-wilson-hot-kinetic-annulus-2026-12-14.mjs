// Finite checks, not a simulation or proof of a Wilson thermal limit.
const assert=(x,m)=>{if(!x)throw Error(m)};
const near=(a,b)=>Math.abs(a-b)<2e-10*(1+Math.abs(a)+Math.abs(b));
let seed=20261214;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), norm=a=>Math.sqrt(dot(a,a));
let masks=0, stars=0, gauss=0, cuts=0;
for(const L of [8,12,16]){
  const N=L**3, at=(x,d)=>{let a=[x%L,Math.floor(x/L)%L,Math.floor(x/(L*L))];a[d]=(a[d]+1)%L;return a[0]+L*a[1]+L*L*a[2]};
  for(const kind of ["rest","sine","oblique","irregular"]){
    const f=Array.from({length:N},(_,x)=>kind==="rest"?1:kind==="sine"?Math.sin(2*Math.PI*(x%L)/L):kind==="oblique"?Math.cos(2*Math.PI*(x%L+Math.floor(x/L)%L)/L):rnd()-.5);
    const aa=Array.from({length:3*N},(_,i)=>(f[i/3|0]+f[at(i/3|0,i%3)])/2);
    const g2=Array.from({length:3*N},(_,i)=>(f[i/3|0]-f[at(i/3|0,i%3)])**2).reduce((a,b)=>a+b,0);
    const J=Array.from({length:3*N},()=>[0,0,0]);
    let c2=0,B2=0;
    for(let x=0;x<N;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
      const xi=at(x,i),xj=at(x,j),xij=at(xi,j),b=(f[x]+f[xi]+f[xj]+f[xij])/4;
      B2+=b*b;
      const edges=[3*x+i,3*xi+j,3*xj+i,3*x+j];
      for(const e of edges){
        const r=Array.from({length:3},()=>rnd()-.5),v=r.map(q=>q/norm(r)),c=b-aa[e];
        c2+=c*c;for(let d=0;d<3;d++)J[e][d]+=c*v[d];
      }
    }
    assert(c2<=g2+1e-9,"endpoint/corner incidence");
    assert(J.reduce((s,v)=>s+dot(v,v),0)<=4*g2+1e-9,"coherent star");
    assert(Math.sqrt(B2)>=Math.max(0,norm(f)-Math.sqrt(g2/2))-1e-9,"corner norm");
    if(kind==="rest")assert(c2===0,"exact rest current");
    masks++;stars+=3*N;
  }
}
for(let sample=0;sample<24;sample++){
  const basis=[];
  for(let j=0;j<3;j++){
    let v=Array.from({length:5},()=>rnd()-.5);
    for(const w of basis){let k=dot(v,w);v=v.map((a,i)=>a-k*w[i]);}
    basis.push(v.map(a=>a/norm(v)));
  }
  const d=Array.from({length:5},()=>2*rnd()-1), Q=basis.map(b=>basis.map(c=>dot(b,d.map((a,i)=>a*c[i]))));
  const nodes=[0,Math.sqrt(3),-Math.sqrt(3)], probs=[2/3,1/6,1/6];
  let m1=0,m2=0;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
    const p=d.map((_,l)=>(nodes[i]*basis[0][l]+nodes[j]*basis[1][l]+nodes[k]*basis[2][l])/Math.sqrt(2));
    const t=dot(d,p.map(a=>a*a)),w=probs[i]*probs[j]*probs[k];m1+=w*t;m2+=w*t*t;
  }
  assert(near(m1,Q.reduce((s,a,i)=>s+a[i]/2,0)),"horizontal Gaussian mean");
  const variance=.5*Q.reduce((s,a)=>s+dot(a,a),0);
  assert(near(m2-m1*m1,variance)&&variance<=.5*dot(d,d)+1e-12,"horizontal variance formula");
  gauss++;
}
for(let trial=0;trial<96;trial++){
  const T=[12,...Array.from({length:8},()=>2*rnd()-1)],H=[-85,...Array.from({length:8},()=>2*rnd()-1)];
  const u=[0,1e-7,1e-4,.01,.1,.2,.5,1,2],S=T.map((x,i)=>2*x-H[i]);
  const ell=[1e-4,.1,.5,1][trial%4], pick=(v,f)=>v.map((x,i)=>f(u[i])?x:0);
  const deriv=v=>v.map((x,i)=>u[i]*x);
  assert(norm(pick(deriv(S),x=>x<ell))<=2*ell*norm(T)+norm(deriv(H))+1e-10,"low derivative norm");
  assert(norm(pick(S.map((x,i)=>x-2*T[i]),x=>x>=ell))<=norm(deriv(H))/ell+1e-10,"moving-energy debit");
  const delta=10**(-4-trial%8), softMass=delta**(-1);
  assert(delta**2*softMass<=1e-4&&softMass>=1e4,"soft mass can be huge with small derivative");
  const z=.1,D=4,c=.04,w=.5,m=c*z*z/w**2;
  assert(w<D&&w**2*m>=c*z*z-1e-16&&w**4*m<=z*z&&w>0,"positive gapped comparator");
  cuts++;
}
console.log(JSON.stringify({masks,stars,gauss,cuts}));
