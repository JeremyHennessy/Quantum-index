// Replays algebraic components only; not a numerical Wilson-vacuum calculation.
export function verify() {
 let n=0, seed=620271;
 const ck=(p)=>{if(!p)throw Error("assertion "+n);n++;};
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const d=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 const len=a=>Math.sqrt(d(a,a));
 const unit=a=>a.map(x=>x/len(a));
 const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
 const mult=([s,...z],[t,...v])=>[s*t-d(z,v),...cross(z,v).map((x,i)=>x+s*v[i]+t*z[i])];
 const pure=a=>[0,...a]; const basis=[[1,0,0],[0,1,0],[0,0,1]];
 const qrand=m=>unit(Array.from({length:m},()=>2*rand()-1));
 const rot=(v,r)=>[Math.cos(r),...v.map(x=>Math.sin(r)*x)];
 const near=(a,b)=>Math.abs(a-b)<2e-12*Math.max(1,Math.abs(a),Math.abs(b));
 let weakest=1;
 for(let j=0;j<6000;j++){
   let q=qrand(4), w=qrand(3);
   if(j%11===0)q=pure(w);
   if(j%17===0)q=[1,0,0,0];
   if(j%19===0)w=basis[j%3];
   const [s,...z]=q, A=d(z,w);
   const B=basis.map(e=>d(mult(pure(e),q).slice(1),w));
   ck(near(A*A+d(B,B),1));
   const cx=cross(z,w), Tw=cx.map((x,i)=>s*w[i]+x);
   ck(near(d(Tw,Tw),1-A*A));
   const delta=0.25*10**(-5*rand());
   let maxPair=0;
   for(const e of basis) for(const v of [delta,delta/4]){
      const r=Math.atan(v), pp=mult(rot(e,r),q), mm=mult(rot(e,-r),q);
      const app=d(pp.slice(1),w), amm=d(mm.slice(1),w);
      ck(near(app+amm,2*Math.cos(r)*A));
      ck(near(0.5*(pp[0]+mm[0]),Math.cos(r)*s));
      maxPair=Math.max(maxPair,Math.min(Math.abs(app),Math.abs(amm)));
   }
   ck(maxPair>=delta/10-1e-15);weakest=Math.min(weakest,maxPair/delta);
 }
 for(let j=0;j<2500;j++){
    const a=qrand(4),b=qrand(4),q=qrand(4),e=basis[j%3],r=(rand()-0.5)/2;
    const inv=([s,...z])=>[s,...z.map(x=>-x)];
    for(const flipped of [false,true]){
       const evala=u=>mult(mult(a,flipped?inv(u):u),b)[0];
       const sym=0.5*(evala(mult(rot(e,r),q))+evala(mult(rot(e,-r),q)));
       ck(near(sym,Math.cos(r)*evala(q)));ck(Math.abs(sym-evala(q))<=r*r/2+1e-15);
    }
    const kap=1+1000*rand(),ba=0.5/kap,L=rand()*4-2,u=r/Math.sqrt(2*ba);
    // Cameron--Martin pair with deterministic kinetic cost, arbitrary path martingale.
    const logZplus=L*u-u*u/2,logZminus=-L*u-u*u/2;
    ck(near(0.5*(logZplus+logZminus),-r*r/(4*ba)));
 }
 return {checks:n,weakest_tested_two_sided_margin_over_delta:weakest};
}
if(typeof process!=="undefined"&&process.argv[1]&&import.meta.url.endsWith(process.argv[1])) console.log(JSON.stringify(verify()));
