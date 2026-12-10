import assert from 'node:assert/strict';

const I = [1,0,0,0];
let rng = 0x7134891e, checks=0, worst=0;
function random() {
  rng = (1664525 * rng + 1013904223) >>> 0;
  return (rng+0.5) / 4294967296;
}
const inv = ([a,b,c,d]) => [a,-b,-c,-d];
function mul([a,b,c,d], [e,f,g,h]) {
  return [a*e-b*f-c*g-d*h, a*f+b*e+c*h-d*g, a*g-b*h+c*e+d*f, a*h+b*g-c*f+d*e];
}
function prod(...args) { return args.reduce(mul,I); }
function randomQ() {
  const q = [random()-.5,random()-.5,random()-.5,random()-.5];
  const m = Math.hypot(...q); return q.map(x=>x/m);
}
function folded(q) { return Math.atan2(Math.hypot(...q.slice(1)), Math.abs(q[0])); }
function dist(u,v) { return folded(mul(inv(u),v)); }
function check(x,label) { assert(x,label); checks++; }
const approx=(a,b)=>Math.abs(a-b)<2e-11;
function linkEqual(A,B) { return Math.max(...A.map((x,i)=>Math.abs(x-B[i]))) < 2e-11; }
function normalProduct(N) {
  return N.reduce((m,row)=>[...m,m.at(-1).map((q,x)=>mul(q,row[x]))],[[I,I,I,I]]);
}
function toNormal(S,N) {
  const p=normalProduct(N);
  return S.map((row,t)=>row.map((e,x)=>prod(p[t][x],e,inv(p[t][(x+1)%4]))));
}
function gauge(S,N,G) {
  return [
    S.map((row,t)=>row.map((e,x)=>prod(G[t][x],e,inv(G[t][(x+1)%4])))),
    N.map((row,t)=>row.map((e,x)=>prod(G[t][x],e,inv(G[t+1][x])))),
  ];
}
function inc(S,N) {
  const T=toNormal(S,N);
  const P=normalProduct(N);
  const D=N.map((row,t)=>row.map((_,x)=>prod(inv(T[t][x]),T[t+1][x])));
  const L=N.map((row,t)=>row.map((_,x)=>{
    const y=(x+1)%4;
    const raw=prod(inv(S[t][x]),N[t][x],S[t+1][x],inv(N[t][y]));
    return prod(P[t][y],raw,inv(P[t][y]));
  }));
  for(let t=0;t<N.length;t++) for(let x=0;x<4;x++) check(linkEqual(D[t][x],L[t][x]),'normal gauge matches independently transported original gauge loop');
  return {D,T};
}
const matrix=(n,f)=>Array.from({length:n},()=>Array.from({length:4},f));
for(let k=0;k<3072;k++){
  const w=[1,2,3,7,12,23,41,64][k%8];
  const S=matrix(w+1,randomQ), N=matrix(w,randomQ), R=matrix(w+1,randomQ), M=matrix(w,randomQ);
  R[0]=S[0].slice();
  const orig=inc(S,N), repl=inc(R,M);
  const endpointGap=Math.abs(folded(prod(...S[w]))-folded(prod(...R[w])));
  let eCost=0, direct=0, angleCost=0;
  for(let x=0;x<4;x++){
    const endpoint=dist(orig.T[w][x],repl.T[w][x]);
    let q=0, l=0;
    for(let t=0;t<w;t++){
      const d=dist(orig.D[t][x],repl.D[t][x]);
      l+=d; q+=d*d;
      const dp=mul(inv(orig.D[t][x]),repl.D[t][x]);
      angleCost+=1-dp[0];
      check(1-dp[0]+1e-14 >= 2*d*d/(Math.PI*Math.PI),'literal relative Wilson price controls folded metric');
    }
    check(endpoint<=l+1e-12,'each edge exact product distance');
    check(endpoint*endpoint<=w*q+1e-12,'each edge original-relative cost');
    direct+=endpoint; eCost+=q;
  }
  check(endpointGap<=direct+1e-12,'gauge-invariant cap mismatch');
  check(endpointGap**2<=4*w*eCost+1e-12,'summed cycle lower bound');
  check(endpointGap**2<=2*w*Math.PI**2*angleCost+1e-12,'literal Wilson loss lower bound');
  worst=Math.max(worst,endpointGap**2/(4*w*eCost));
  const g=matrix(w+1,randomQ), h=matrix(w+1,randomQ); h[0]=g[0].slice();
  const [SS,NN]=gauge(S,N,g), [RR,MM]=gauge(R,M,h);
  const o=inc(SS,NN), r=inc(RR,MM);
  for(let t=0;t<w;t++) for(let x=0;x<4;x++){
    const y=(x+1)%4, q0=g[0][y];
    check(linkEqual(o.D[t][x],prod(q0,orig.D[t][x],inv(q0))),'original depends only on lower gauge');
    check(linkEqual(r.D[t][x],prod(q0,repl.D[t][x],inv(q0))),'independent graft gauge depends only on common lower gauge');
    check(approx(dist(o.D[t][x],r.D[t][x]),dist(orig.D[t][x],repl.D[t][x])),'price invariant with independently changed interior gauges');
  }
  // Both copies may be independently center-flipped on their top edges.
  const center=(row)=>row.map((q,x)=>x%3===0?q.map(v=>-v):q);
  check(approx(endpointGap, Math.abs(folded(prod(...center(R[w])))-folded(prod(...S[w])))), 'top cap center-blind');
}
for(let w=1;w<=96;w++) {
  const S=matrix(w+1,()=>I), N=matrix(w,()=>I), T=matrix(w+1,()=>I);
  const within=.731;
  for(let t=0;t<=w;t++) for(let x=0;x<4;x++) T[t][x]=[Math.cos(t*within/(4*w)),Math.sin(t*within/(4*w)),0,0];
  const D=inc(T,N).D;
  const b=folded(prod(...T[w]));
  const q=D.reduce((s,row)=>s+row.reduce((h,x)=>h+folded(x)**2,0),0);
  check(approx(b,within),'sharp coherent four-edge circle cap');
  check(approx(4*w*q,within*within),'both Cauchy factors saturated by distributed displacement');
}
for(let w=1;w<=100;w++) {
  const t=3n**BigInt(4*w)*2n**BigInt(w), s=4n**BigInt(4*w);
  check(t<s,'Chernoff constant strictly smaller than one');
}
console.log(JSON.stringify({checks, nonflat_collars:3072, widths:[1,2,3,7,12,23,41,64], exact_circle_widths:96, nonflat_largest_observed_price_ratio:worst,chernoff_factor:Math.pow(2,1/4)*.75,status:'PASS'}));
