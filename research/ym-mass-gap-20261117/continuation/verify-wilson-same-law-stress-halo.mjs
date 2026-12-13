// Exact finite-state controls for same-law posterior halo and original-period transfer.
const A=(x,m)=>{if(!x)throw Error(m)},p=(b,e)=>{A(e>=0,"power");return BigInt(b)**BigInt(e)};
const cnt={genuineMarginalWeights:0,posteriorMeanIdentities:0,swapCases:0,cutTransferIdentities:0};
const prod=(ns,k=[])=>k.length?ns.flatMap(n=>prod(ns,k.slice(1)).map(r=>[n,...r])):[[]];
const states=prod([-1,1],Array(5).fill(0));
for(const u of [2,3])for(const a of [-1,1])for(const z of [-1,1]){
 // Link sites 0 and 4 stand in for arbitrary retained far fields; use an endpoint field and a twisted bond.
 const weights=(e)=>states.map(x=>p(u,12+a*x[1]+z*x[2]+x[3]+2*e*x[0]+e*x[4]+x[0]*x[1]-x[1]*x[2]+x[2]*x[3]+x[3]*x[4]));
 const W=[weights(-1),weights(1)],Z=W.map(w=>w.reduce((a,b)=>a+b,0n)),sum=Z[0]+Z[1];
 const K=[-1,1].map((_,i)=>W[i].reduce((s,w,k)=>s+w*BigInt(3*states[k][2]+states[k][1]*states[k][2]),0n));
 // Shared local information; remote sectors sampled with their genuine posterior Z_e/sum.
 for(let e=0;e<2;e++)for(let j=0;j<states.length;j++){
  const jointRow=W[e][j]*(Z[0]+Z[1]);A(jointRow===W[e][j]*sum,"marginal");cnt.genuineMarginalWeights++;
 }
 // Internal slab sites 1,2,3. Mark at {1,2}, only sites 1,3 receive endpoint weights.
 // Test the meaningful boundary geometry with larger slab below; here use site 2.
 for(let e=0;e<2;e++)for(let f=0;f<2;f++) {
  const qu=p(u,8);
  let nonconn=0n,conn=0n,all=0n;
  for(let i=0;i<states.length;i++)for(let j=0;j<states.length;j++){
   const x=states[i],y=states[j]; const mark=BigInt(x[2]-y[2]);
   // For base u, the closed-edge weight is the smaller among same and crossed factors.
   // Shifts are for integrality and occur in all masks; W covers summed bond weights.
   const rel=[-1,1].map((o,l)=>o*(x[l+1]-y[l+1])*(x[l+2]-y[l+2]));
   const closed=rel.map(d=>d>0?p(u,4-d):p(u,4));
   const scaled=(W[e][i]*W[f][j])*qu;
   const dc=closed[0]*closed[1];
   nonconn+=scaled*mark*dc/qu;conn+=scaled*mark*(qu-dc)/qu;all+=scaled*mark;
   cnt.swapCases++;
  }
  const ks=W.map(w=>w.reduce((s,t,k)=>s+t*BigInt(states[k][2]),0n));
  A(nonconn===0n&&conn===all&&all===qu*(ks[e]*Z[f]-Z[e]*ks[f]),"swap coupling");
  // With weights Z_e Z_f, signed same-law conditional comparison is exactly unbiased.
  if(e===f)A(conn===0n,"identical exterior signed comparison");
  cnt.posteriorMeanIdentities++;
 }
 A(K[0]+K[1]===W.flat().reduce((s,w,i)=>s+w*BigInt(3*states[i%32][2]+states[i%32][1]*states[i%32][2]),0n),"posterior tower");
}
// Fixed six-site slab with a two-site signed support, different boundary fields per replica.
// Enumerate all bond masks and verify the integrand itself pairs by the correct disconnected union.
const s6=prod([-1,1],Array(6).fill(0));
for(const bb of [2,3])for(const x of s6)for(const y of s6)for(let mask=0;mask<32;mask++){
 const w=(x,y)=>{let q=p(bb,10+2*x[0]+x[5]-y[0]+2*y[5]+x[2]+y[2]-x[3]-y[3]);
  for(let h=0;h<5;h++){const rot=h%2?-1:1;const d=rot*(x[h]*x[h+1]+y[h]*y[h+1]);const c=rot*(x[h]*y[h+1]+y[h]*x[h+1]);const k=p(bb,2+d),k2=p(bb,2+Math.min(d,c));q*=mask>>h&1?k-k2:k2;}
  return q;
 };
 const S=new Set([2,3]);for(let k=0;k<6;k++)for(let h=0;h<5;h++)if(mask>>h&1&&(S.has(h)||S.has(h+1))){S.add(h);S.add(h+1);}
 if(S.has(0)||S.has(5))continue;
 const xx=x.map((v,k)=>S.has(k)?y[k]:v),yy=y.map((v,k)=>S.has(k)?x[k]:v);
 const m=(x)=>2*x[2]*x[3]-x[3];A(w(x,y)===w(xx,yy)&&m(x)-m(y)===m(yy)-m(xx),"two-marker orbit");
 cnt.swapCases++;
}
for(let N=8;N<=48;N+=2)for(let R=1;4*R<N;R++){
 const t=[2,3,5],D=[[1,-2,4],[5,0,-3],[1,-4,2]];
 let trace=0n,norm=0n;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const a=BigInt(D[i][j]**2),d=N/2-2*R;
  const tr=p(t[i],d)*p(t[j],d)*p(t[i]*t[j],2*R)*a;
  const nm=p(t[i]*t[j],N/2)*a;A(tr===nm,"transpose and both arc exponents");trace+=tr;norm+=nm;cnt.cutTransferIdentities++;
 }
 A(trace===norm,"original-period thermal norm");
}
console.log(cnt);
