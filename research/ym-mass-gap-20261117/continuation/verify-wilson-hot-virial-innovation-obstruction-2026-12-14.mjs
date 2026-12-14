// Independent checks of the dual inequalities for arbitrary candidate correctors.
const check=(a,x)=>{if(!a)throw Error(x)};
const dot=(v,w)=>v.reduce((s,x,i)=>s+x*w[i],0), norm=v=>Math.sqrt(dot(v,v));
const times=(v,c)=>v.map(x=>x*c), sub=(v,w)=>v.map((x,i)=>x-w[i]);
const finite=(z,n)=>[z*(1+.015*n),z*(.5+.007*n)];
const rot=(x,ts,ws)=>{const y=x.slice();for(let i=0;i<ws.length;i++){const j=2*i+1,u=ws[i]*ts,c=Math.cos(u),s=Math.sin(u);y[j]=c*x[j]-s*x[j+1];y[j+1]=s*x[j]+c*x[j+1];}return y;};
const der=(x,ws)=>[0,-ws[0]*x[2],ws[0]*x[1],-ws[1]*x[4],ws[1]*x[3],0];
const average=(x,t,ws)=>{const y=x.slice();for(let i=0;i<ws.length;i++){const j=2*i+1,u=ws[i]*t,s=Math.sin(u)/u,c=(1-Math.cos(u))/u;y[j]=s*x[j]-c*x[j+1];y[j+1]=c*x[j]+s*x[j+1];}return y;};
const Q=a=>a.map((x,i)=>i===0||i===2||i===4?0:x);
let tests=0,optic=0,osc=0;
for(const z of [.0001,.002,.01,.04])for(let n=0;n<32;n++){
  const t=[1,1,.009*n,-.4,.005*n,0];
  // Magnetic static position fluctuation can be huge, but Q removes it.
  const m=[-50,0,.25,-0,.3*n,0],s=sub(t,m),H=sub(times(t,2),s);
  const w=finite(z,n),probe=Q(t),vn=norm(probe),tt=norm(der(t,w));
  const V=[1,Math.sin(n),.15*n,Math.cos(n),2,7];
  const lv=der(V,w);
  for(const gamma of [0,.42,1,1.6]){
    const target=sub(s,times(H,gamma)), gammaSign=Math.sign(1-gamma)||1;
    const R=sub(target,lv),Rnorm=norm(R);
    const cut=Math.max(0,Math.abs(1-gamma)*vn**2-tt*norm(V)-norm(sub(t,probe))*norm(lv))/vn;
    check(norm(Q(R))>=cut-1e-11,"conditional dual obstruction");tests++;
    const ts=.075/z,dn=norm(der(target,w));
    const actual=dot(probe,rot(target,ts,w));
    check(Math.abs(actual-(1-gamma)*vn**2)<=vn*ts*dn+1e-11,"time persistence");optic++;
    const est=Math.abs(1-gamma)*vn-0.5*ts*dn-2*norm(V)/ts;
    check(Rnorm>=est-1e-10,"finite-time generator obstruction");
    const avTarget=dot(probe,average(target,ts,w)),avDerivative=dot(probe,average(lv,ts,w));
    check(Math.abs(avDerivative-dot(probe,sub(rot(V,ts,w),V))/ts)<1e-10,"exact boundary term");
    check(Math.abs(avTarget-(1-gamma)*vn**2)<=0.5*ts*dn*vn+1e-10&&Math.abs(gammaSign*avDerivative)<=2*vn*norm(V)/ts+1e-10,"time averaging guard");
  }
}
for(const z of [1e-8,1e-6,.0001,.01,1,50]){
 const vt=1/(4*Math.sqrt(z)),dp=2*Math.sqrt(z);
 for(const q of [-2,-.3,.1,4])for(const p of [.3,-.7,1]){
  check(Math.abs(.5*((2*p)*p+q*(-2*z*q))-(p*p-z*q*q))<1e-12*(1+z*q*q),"harmonic virial");
  check(Math.abs(vt*dp-.5)<1e-14,"unbounded harmonic force scale");osc++;
 }
}
console.log(JSON.stringify({conditionalTests:tests,timeTests:optic,harmonic:osc}));
