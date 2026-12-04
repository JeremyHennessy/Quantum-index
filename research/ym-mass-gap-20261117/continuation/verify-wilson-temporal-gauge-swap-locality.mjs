// Exact Q8 checks for the segmented temporal chart and hybrid words; Node.js.
const ck=(c,s)=>{if(!c)throw Error(s);};
const G=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const adj=([a,b,c,d])=>[a,-b,-c,-d], eq=(a,b)=>a.every((x,i)=>x===b[i]);
const conj=(a,x)=>mul(mul(a,x),adj(a));
let t=37;const rng=()=>{t=(Math.imul(t,1664525)+1013904223)>>>0;return G[(t>>>24)%8];};
let chart=0,hybrid=0,wrap=0;
for(let l=2;l<=16;l++)for(let trial=0;trial<100;trial++){
 const u=Array.from({length:l},rng),s=Array.from({length:l},rng),a=rng(),b=rng();
 const d=u.slice(1).map((x,i)=>mul(x,adj(u[i])));let x=u[0], y=mul(mul(a,u[0]),adj(b));
 for(let j=0;j<l;j++){
  ck(eq(x,u[j]),"invert chart");ck(eq(y,mul(mul(a,u[j]),adj(b))),"residual equivariance");
  if(j<l-1){x=mul(d[j],x);y=mul(conj(a,d[j]),y);}chart++;
 }
 const A=rng(),B=rng(),p=mul(mul(mul(A,u[0]),adj(B)),adj(u[l-1]));
 const p2=mul(mul(mul(conj(a,A),mul(mul(a,u[0]),adj(b))),adj(conj(b,B))),adj(mul(mul(a,u[l-1]),adj(b))));
 ck(eq(p2,conj(a,p)),"wrap covariant");wrap++;
 let set=new Set;for(const h of G){
  let z=mul(s[0],adj(h));for(const di of d)z=mul(di,z);
  set.add(mul(z,adj(u[l-1])).join());
 }
 ck(set.size===8,"hybrid anchor Haar");hybrid++;
}
for(let l=2;l<=50;l++){
 const e=Array.from({length:l},()=>G[0]);e[0]=G[2];e[l-1]=adj(G[2]);
 let full=G[0],partial=G[0];for(const [j,x] of e.entries()){full=mul(x,full);if(j)partial=mul(x,partial);}
 ck(eq(full,G[0])&&!eq(partial,G[0]),"far events remain in one spatial word");
}
console.log({chart,hybrid,wrap,nonlocal:49});
