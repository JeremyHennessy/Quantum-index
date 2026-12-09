const ck=(x,m)=>{if(!x)throw Error(m);};
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n);
const outer=(a,b)=>a.map(v=>b.map(w=>v*w));
const mult=(a,b)=>a.map(row=>b[0].map((_,i)=>dot(row,b.map(c=>c[i]))));
const frame=[[1n,0n,0n,0n],[0n,1n,0n,0n],[1n,1n,0n,0n],[0n,0n,1n,0n],[0n,0n,0n,1n],[0n,0n,1n,-1n]];
const sector=i=>Number(i>=3);
let pathChecks=0;
for(let h=3;h<=8;h++){
 for(let i=0;i<frame.length;i++)for(let j=0;j<frame.length;j++)if(sector(i)===sector(j)){
   const k=frame.findIndex(u=>dot(frame[i],u)*dot(u,frame[j])!==0n);
   ck(k>=0,"explicit two-hop connector");
   const word=[i,k,j,...Array(h-3).fill(j)];
   const prod=word.map(v=>outer(frame[v],frame[v])).reduce(mult);
   const gain=word.slice(1).reduce((g,v,at)=>g*dot(frame[word[at]],frame[v]),1n);
   const want=outer(frame[i],frame[j]);
   ck(gain!==0n&&prod.every((row,r)=>row.every((v,c)=>v===want[r][c]*gain)),"exact operator word");
   pathChecks++;
 }
}
let slowChecks=0;
for(let k=2n;k<=2048n;k*=2n){
  // These integer vectors are k times e1,e2,eps(e1+e2),eps(e1-e2).
  const F=[[k,0n],[0n,k],[1n,1n],[1n,-1n]];
  let max=0n;
  for(const i of F)for(const j of F)for(const l of F){
   const entry=i[0]*l[1]*dot(i,j)*dot(j,l);
   const abs=entry>=0n?entry:-entry;
   max=max>abs?max:abs;
   slowChecks++;
  }
  // Thus original normalized raw three-word gain is <= 1/k^2.
  ck(max===k**4n,"sharp small-path-coefficient control");
}
const q=(...xs)=>xs.map(BigInt);
const star=([a,b,c,d])=>[a,-b,-c,-d];
const neg=v=>v.map(x=>-x);
const mul=([a,b,c,d],[e,f,g,h])=>[
 a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const Q=[q(6,8,0,0),q(5,5,-5,5),q(0,0,0,10),q(8,0,6,0)];
let slotChecks=0;
for(const lens of [[3,3,3,4],[4,3,5,6],[5,4,4,8]]){
 const d=lens.map((_,j)=>lens.slice(0,j).reduce((a,b)=>a*b,1)), V=lens.reduce((a,b)=>a*b,1);
 const shift=(u,i)=>Math.floor(u/d[i])%lens[i]===lens[i]-1?u-(lens[i]-1)*d[i]:u+d[i];
 const edge=(u,i,cut)=> Math.floor(u/d[i])%lens[i]===lens[i]-1&&i===cut ? neg(Q[(u+i*3)%4]):Q[(u+i*3)%4];
 const plaq=(u,i,j,cut)=>[edge(u,i,cut),edge(shift(u,i),j,cut),star(edge(shift(u,j),i,cut)),star(edge(u,j,cut))].reduce(mul);
 for(let u=0;u<V;u++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let cut=0;cut<3;cut++){
  const plain=plaq(u,i,j,-1), changed=plaq(u,i,j,cut);
  ck(plain.every((x,z)=>x===changed[z]),"periodic flat center leaves curvature");
  const slot=(p,g)=>mul(mul(g,[0n,...p.slice(1)]),star(g));
  ck(slot(plain,edge(u,cut,-1)).every((x,z)=>x===slot(changed,edge(u,cut,cut))[z]),"transported slot invariant including wrapped link");
  slotChecks++;
 }
}
console.log(JSON.stringify({pathChecks,slowChecks,slotChecks}));
