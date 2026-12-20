// Actual link-graph geometry and quaternion algebra; does not numerically sample the vacuum.
export function verify(){
 let count=0,seed=22161519,worst=0;const ok=(z)=>{if(!z)throw Error("assertion "+count);count++};
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const d=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0),norm=a=>Math.sqrt(d(a,a)),unit=a=>a.map(x=>x/norm(a));
 const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x],err=(a,b)=>norm(a.map((x,i)=>x-b[i]));
 const pack=(s,v)=>[s,...v],pure=v=>pack(0,v),I=[1,0,0,0],inv=([s,...v])=>pack(s,v.map(x=>-x));
 const mul=([a,...x],[b,...y])=>pack(a*b-d(x,y),cross(x,y).map((z,i)=>z+a*y[i]+b*x[i]));
 const ad=(a,y)=>mul(mul(a,pure(y)),inv(a)).slice(1);
 const U=(n)=>unit(Array.from({length:n},()=>rnd()*2-1));
 const rot=(r)=>pack(Math.cos(r),U(3).map(x=>Math.sin(r)*x));
 const vdef=q=>Math.max(0,1-q[0]);
 const edge=(a,b,u,v)=>{
   const q=mul(mul(mul(a,v),inv(b)),inv(u)),O=mul(mul(u,b),inv(v));
   const spin=(y,sgn)=>{const v=q.slice(1),z=cross(v,y);return z.map((x,i)=>q[0]*y[i]+sgn*x)};
   return {q,orig:y=>spin(ad(O,y),1),ref:y=>spin(ad(a,y),-1),a};
 };
 const apply=(A,x)=>A.reduceRight((v,e)=>e.orig(v),x);
 for(let j=0;j<8600;j++){
   const k=(j%5===0)?0:10**(-4*rnd()),f=()=>j%2===0?U(4):rot(k);
   const a=f(),b=f(),c=f(),e=f(),A=f(),B=f(),C=f(),E=f(),u=f(),v=f(),w=f(),z=f(),x=U(3);
   const p=[edge(a,A,u,v),edge(b,B,v,z)],q=[edge(c,C,u,w),edge(e,E,w,z)];
   for(const e of [...p,...q]){
      const raw=e.orig(x),alt=e.ref(x),W=vdef(e.q);
      ok(err(raw,alt)<2e-12);
      ok(err(raw,ad(e.a,x))**2<=2*W+2e-12);
      ok(Math.abs(d(raw,raw)-(1-d(e.q.slice(1),ad(e.a,x))**2))<3e-12);
   }
   const p0=mul(a,b),q0=mul(c,e);
   const W0=vdef(mul(p0,inv(q0)));
   ok(err(ad(p0,x),ad(q0,x))**2<=8*W0+3e-12);
   const P=apply(p,x),QQ=apply(q,x),W=W0+[...p,...q].reduce((s,e)=>s+vdef(e.q),0);
   ok(err(P,QQ)**2<=16*W+4e-12);
   ok(d(P,QQ)>=1-9*W-4e-12);
   if(k>0&&W>1e-14)worst=Math.max(worst,err(P,QQ)**2/W);
 }
 // Finite open link adjacency for the nonwrapping lift of a large torus.
 const key=(p,a)=>[...p,a].join(","),vAdd=(p,a)=>p.map((x,i)=>x+Number(i===a));
 let adj=new Map();
 function square(p,a,b){return [key(p,a),key(vAdd(p,b),a),key(p,b),key(vAdd(p,a),b)]}
 for(let x=-3;x<=10;x++)for(let y=-3;y<=10;y++)for(let z=-2;z<=2;z++)
 for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
   const ls=square([x,y,z],a,b);
   for(const e of ls){if(!adj.has(e))adj.set(e,new Set);for(const f of ls)if(f!==e)adj.get(e).add(f)}
 }
 const choose=(n,k)=>{let u=1;for(let i=1;i<=k;i++)u=u*(n+1-i)/i;return Math.round(u)};
 for(let a=0;a<=4;a++)for(let b=0;b<=4;b++){
   if(a+b===0)continue;
   const F=square([-1,0,0],0,2),G=square([a,b,0],0,2),seen=new Map(F.map(x=>[x,0]));
   let frontier=new Map(F.map(x=>[x,1])),hits=[],depth=0;
   while(frontier.size){
      hits=G.filter(x=>frontier.has(x));if(hits.length)break;
      let nxt=new Map;
      for(const [x,n] of frontier)for(const y of adj.get(x)){
         if(!seen.has(y)||seen.get(y)===depth+1){seen.set(y,depth+1);nxt.set(y,(nxt.get(y)||0)+n)}
      }
      frontier=nxt;depth++;
   }
   ok(depth===a+b);ok(hits.length===1&&hits[0]===key([a,b,0],2));
   ok(frontier.get(hits[0])===choose(a+b,a));
 }
 return {checks:count,largest_tested_contrast_defect_ratio:worst};
}
if(typeof process!=="undefined"&&process.argv[1]&&import.meta.url.endsWith(process.argv[1])) console.log(JSON.stringify(verify()));
