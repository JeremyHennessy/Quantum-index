// Run with Node: node replay_su2_flat_cutoff.mjs
// Numerical regression only; the argument is in SU2-FLAT-HOLONOMY-CUTOFF-DERIVATIVE.md.
const I=[1,0,0,0];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const scale=(v,s)=>v.map(x=>s*x), add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>add(a,scale(b,-1));
const norm=v=>Math.hypot(...v);
const exp=v=>{const r=norm(v);return [Math.cos(r),...scale(v,r?Math.sin(r)/r:1)];};
const log=q=>{const v=q.slice(1),r=norm(v);return scale(v,r?Math.atan2(r,q[0])/r:1);};
const shift=(x,i,h=1)=>x.map((n,j)=>j===i?n+h:n);
const cube=b=>Array.from({length:b**4},(_,n)=>Array.from({length:4},(_,i)=>Math.floor(n/b**i)%b));
const o2=cube(2);
function caseTest(L,b,theta,mode) {
  const A=theta.map(t=>exp([t/L,0,0]));
  const a=(x,j)=>mode==="homogeneous"?(j===1?[0,1,0]:[0,0,0]):
    [Math.cos(2*Math.PI*(x[0]+x[3]+j)/L),
     Math.sin(2*Math.PI*(x[1]+2*x[2]+2*j)/L),
     Math.cos(2*Math.PI*(x[2]-x[3]+j)/L)];
  function withEpsilon(eps,mu,nu) {
    const memo=new Map();
    function link(k,x,j) {
      x=x.map(n=>((n%(L/2**k))+L/2**k)%(L/2**k));
      if(!k) return mul(exp(scale(a(x,j),eps)),A[j]);
      const key=[k,...x,j].join(",");
      if(memo.has(key))return memo.get(key);
      const root=scale(x,2), end=shift(root,j,2);
      function tree(r,o){
        let u=r,q=I;
        for(let i=0;i<4;i++)if(o[i]){q=mul(q,link(k-1,u,i));u=shift(u,i);}
        return q;
      }
      const paths=o2.map(o=>{
        const p=add(root,o);
        return mul(mul(mul(tree(root,o),link(k-1,p,j)),link(k-1,shift(p,j),j)),inv(tree(end,o)));
      });
      if(paths.some(p=>Math.SQRT2*norm(sub(p,paths[0]))>=.5))throw Error("cutoff active");
      const average=scale(paths.map(p=>log(mul(inv(paths[0]),p))).reduce(add),1/16);
      const result=mul(paths[0],exp(average));memo.set(key,result);return result;
    }
    const x=[0,0,0,0], k=Math.log2(b);
    return log(mul(mul(mul(link(k,x,mu),link(k,shift(x,mu),nu)),inv(link(k,shift(x,nu),mu))),inv(link(k,x,nu))));
  }
  const adj=(j,v)=>mul(mul(A[j],[0,...v]),inv(A[j])).slice(1);
  const f=(x,mu,nu)=>sub(sub(adj(mu,a(shift(x,mu),nu)),a(x,nu)),sub(adj(nu,a(shift(x,nu),mu)),a(x,mu)));
  let worst=0, normRatio=null;
  for(let mu=0;mu<4;mu++)for(let nu=mu+1;nu<4;nu++){
    let want=[0,0,0];
    for(const o of cube(b))for(let r=0;r<b;r++)for(let s=0;s<b;s++){
      const x=shift(shift(o,mu,r),nu,s);
      const t=x.reduce((v,n,i)=>v+n*theta[i]/L,0), q=exp([t,0,0]);
      want=add(want,mul(mul(q,[0,...f(x,mu,nu)]),inv(q)).slice(1));
    }
    want=scale(want,b**-4);
    const h=1e-6;
    const got=scale(sub(withEpsilon(h,mu,nu),withEpsilon(-h,mu,nu)),.5/h);
    worst=Math.max(worst,norm(sub(want,got)));
    if(mode==="homogeneous"&&mu===0&&nu===1){
      normRatio=norm(got)/(b*b*norm(f([0,0,0,0],mu,nu)));
      const q=theta[0]/L;
      if(Math.abs(normRatio-(Math.sin(b*q)/(b*Math.sin(q)))**2)>2e-7)throw Error("homogeneous ratio");
    }
  }
  if(worst>2e-8)throw Error("derivative residual: "+worst);
  return {mode,L,b,worst,normRatio};
}
const checks=[
  caseTest(8,2,[0,0,0,0],"inhomogeneous"),
  caseTest(8,2,[.7,-.3,1.1,-.8],"inhomogeneous"),
  caseTest(16,4,[.7,-.3,1.1,-.8],"inhomogeneous"),
  caseTest(8,2,[Math.PI/2,0,0,0],"homogeneous"),
  caseTest(16,4,[Math.PI/2,0,0,0],"homogeneous"),
  caseTest(32,8,[Math.PI/2,0,0,0],"homogeneous"),
];
console.log(JSON.stringify(checks,null,2));
