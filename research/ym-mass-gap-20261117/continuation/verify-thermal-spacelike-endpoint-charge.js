/* Verification only. Run with Node.js. */
const result = (() => {
  let exact=0, numerical=0;
  function ck(c,m,kind="numerical") {
    if(!c) throw Error(m);
    kind==="exact" ? exact++ : numerical++;
  }
  let seed=61592173;
  const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)+.5)/4294967296;
  const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
  function shell(v,scale) {
    const s=scale*scale,n=dot(v,v);
    return {e:s+n,k:v.map(x=>2n*scale*x),d:s-n};
  }
  for(let j=0;j<9000;j++){
    const vv=()=>Array.from({length:3},()=>BigInt(Math.floor(121*rnd())-60));
    const a=shell(vv(),257n),b=shell(vv(),257n);
    const [p,p2]=a.e*b.d<=b.e*a.d?[a,b]:[b,a];
    const D=p.d*p2.d,E=p.e*p2.d,F=p2.e*p.d;
    const k=p.k.map(x=>x*p2.d),l=p2.k.map(x=>x*p.d);
    const q=l.map((x,i)=>x-k[i]),Q2=dot(q,q),W=F-E,U=Q2-W*W;
    ck(E*E-dot(k,k)===D*D&&F*F-dot(l,l)===D*D,'mass shell','exact');
    ck(U===2n*(E*F-dot(k,l)-D*D)&&U>=0n,'relative Minkowski scalar','exact');
    ck(2n*dot(k,q)===2n*E*W-U,'angle delta with its sign','exact');
    ck(Q2*dot(k,k)>=dot(k,q)**2n,'physical angles','exact');
    ck(2n*(E*F+dot(k,l)+D*D)===4n*E*F-U,'stress energy numerator','exact');
    ck(-2n*(E*F-dot(k,l))+4n*D*D===2n*D*D-U,'trace numerator','exact');
  }
  for(const q of [19n,137n,928n]) for(let t=1n;t<q;t++)
    for(const x of [0n,1n,7n,17n,103n]) {
      const w=q-t,u=t*(2n*q-t),E=t+2n*x,F=E+2n*w;
      ck(E*F-u===4n*q*x+4n*x*x,'massless radial stress','exact');
    }
  const A=t=>2*Math.sqrt(Math.expm1(t));
  const Ac=t=>2*Math.asinh(Math.sqrt(Math.expm1(t)));
  const th=(t,m,q)=>{
    const u=t*(2*q-t),z=4*m*m/u;
    return t/2+(q*z/2)/(Math.sqrt(1+z)+1);
  };
  for(let j=0;j<5000;j++){
    const q=.15+4*rnd(),t=q*(.02+.96*rnd()),m=.02+1.5*rnd(),u=t*(2*q-t),w=q-t;
    const e=th(t,m,q);
    ck(Math.abs(e*e+w*e-u/4-q*q*m*m/u)<2e-10*Math.max(1,e*e),'incoming radial root');
    ck(e+1e-12>=m,'threshold at or above rest energy');
    ck(Math.abs((2*e*(e+w)-u/2)-2*q*q*m*m/u)<1e-9*Math.max(1,e*e),'threshold energy matrix element');
  }
  const target=3**.75, limiting=[];
  for(const q of [.25,1,4]) for(const a of [A,Ac]) {
    const m=1e-10;
    let best=0,arg=0;
    for(let j=0;j<=20000;j++){
      const t=m*Math.exp(-14+(Math.log(q/m)+14)*j/20000);
      const r=Math.sqrt(m)*a(t)/th(t,m,q);
      if(r>best){best=r;arg=t/m;}
    }
    ck(Math.abs(best-target)<1e-5&&Math.abs(arg-Math.sqrt(3))<.004,'massive critical ratio');
    limiting.push([q,a.name,best,arg]);
  }
  function integrate(f,a,b,N){
    const h=(b-a)/N;let z=f(a)/2+f(b)/2;
    for(let j=1;j<N;j++) z+=f(a+h*j);
    return h*z;
  }
  const saddles=[];
  for(const q of [.25,1,4]) for(const K of [4096,65536,1048576]) for(const cap of [.125,.25,.5,1]){
    const B=cap*K*K/Math.log(K),H=K/Math.sqrt(B);
    const ymax=Math.min(Math.sqrt(B*q),2*H+22);
    const u=integrate(y=>2*y**3*Math.exp(2*H*y-y*y/2-2*H*H),0,ymax,8000);
    for(const a of [A,Ac]){
      const v=integrate(y=>2*y**3*Math.exp(K*a(y*y/B)-y*y/2-2*H*H),0,ymax,8000);
      const logDiff=Math.log(v/u), err=6*H**4/B+1e-10;
      ck(Math.abs(logDiff)<err,'saddle matches analytical O(H^4/B) error '+JSON.stringify({q,K,cap,logDiff,err}));
      if(K===1048576) saddles.push([q,cap,a.name,logDiff,2*H*H-4*Math.log(B)+Math.log(v)]);
    }
  }
  for(const B of [1.01,2,10,32]) for(const t of [0,.03,.25,.8,1.7]){
    const z=Math.exp(-B*t/2);
    const series=p=>Array.from({length:3000},(_,i)=>z**(i+1)/(i+1)**p).reduce((s,x)=>s+x,0);
    ck(z<=series(2)&&series(2)<=z*(Math.PI**2/6)+1e-12,'first zeta sum');
    ck(z<=series(3)&&series(3)<1.203*z+1e-12,'second zeta sum');
  }
  return {status:'PASS',exact,numerical,massive_profile_limit:target,limiting,saddles};
})();
if(typeof console !== 'undefined') console.log(JSON.stringify(result));
