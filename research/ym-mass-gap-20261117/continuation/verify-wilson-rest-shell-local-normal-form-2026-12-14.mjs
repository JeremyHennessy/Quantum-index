// Rational structural checks. No Hamiltonian cutoff is used by the accompanying proof.
// Standalone: node verify-wilson-rest-shell-local-normal-form-2026-12-14.mjs
const check=(p,why)=>{if(!p)throw Error(why)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);check(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g]};
const plus=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const times=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const z=q(0),I=(d,f)=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i,j)));
const map=(as,f)=>I(as[0].length,(i,j)=>f(as.map(a=>a[i][j]),i,j));
const add=(a,b)=>map([a,b],([x,y])=>plus(x,y));
const sub=(a,b)=>map([a,b],([x,y])=>plus(x,neg(y)));
const scale=(a,k)=>map([a],([x])=>times(x,k));
const mul=(a,b)=>I(a.length,(i,j)=>a[i].reduce((s,x,k)=>plus(s,times(x,b[k][j])),z));
const com=(a,b)=>sub(mul(a,b),mul(b,a));
const trans=a=>I(a.length,(i,j)=>a[j][i]);
const zero=a=>a.every(r=>r.every(x=>x[0]===0n));
let entryChecks=0,omissionCases=0,highNeutral=0,seed=137246869;
const rnd=m=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%m};
function run(d,label,W){
 const K=I(d,(i,j)=>q(i===j?label[i]:0)),E=a=>map([a],([x],i,j)=>label[i]===label[j]?x:z);
 const J=a=>map([a],([x],i,j)=>label[i]===label[j]?z:q(x[0],x[1]*BigInt(label[i]-label[j])));
 const must=(a,why)=>{check(zero(a),why);entryChecks+=d*d;};
 const W0=E(W),W1=sub(W,W0),L=J(W),M=com(L,W0),D=E(com(W1,L));
 const Q1=scale(add(M,scale(D,q(1,2))),q(-1)),pre=com(W,Q1),Q2=scale(J(pre),q(-1)),R=com(W,Q2);
 must(sub(com(K,L),W1),"electric inverse");
 must(add(trans(L),L),"skew L");
 must(sub(trans(Q1),Q1),"symmetric first correction");
 must(sub(trans(Q2),Q2),"symmetric second correction");
 must(sub(scale(E(com(W,M)),q(2)),com(D,W0)),"zero-grade Jacobi coefficient");
 must(E(pre),"exact cancellation of resonant obstruction");
 must(add(com(K,Q1),com(W,W0)),"first residual");
 must(add(com(K,Q2),pre),"second residual");
 if(!zero(E(com(W,scale(M,q(-1))))))omissionCases++;
 if(label.some((v,k)=>label.indexOf(v)!==k)&&!zero(E(com(W,M))))highNeutral++;
 for(const g of [q(1,11),q(5,17),q(2,3)]){
  const H=add(K,scale(W,g)),Q=add(W0,add(scale(Q1,g),scale(Q2,times(g,g))));
  const g3=times(times(g,g),g), U=add(add(com(W,L),Q1),scale(Q2,g));
  must(sub(com(H,Q),scale(R,g3)),"exact interacting conservation");
  const rhs=add(sub(com(H,com(H,L)),scale(com(H,U),g)),scale(R,g3));
  must(sub(com(H,W),rhs),"actual source identity without resolving energies");
 }
}
for(let c=0;c<40;c++){
 const d=4+c%7,label=Array.from({length:d},(_,i)=>i<2?0:(i<4?1:rnd(7)));
 const W=I(d,(i,j)=>i===j?z:q(rnd(15)-7));
 for(let i=0;i<d;i++)for(let j=0;j<i;j++)W[i][j]=W[j][i];
 for(let i=0;i<d;i++)W[i][i]=q(W[i].reduce((s,v)=>s+(v[0]<0n?-v[0]:v[0]),1n+BigInt(rnd(4))));
 run(d,label,W);
}
// Character-basis active class sector of two Wilson faces sharing only a vertex.
// These fixtures just verify the algebra; the proof is not based on a truncated trace.
for(let cap=2;cap<4;cap++){
 const states=Array.from({length:(cap+1)**2},(_,i)=>[Math.floor(i/(cap+1)),i%(cap+1)]);
 const degree=j=>4*j*(j+2);
 const W=I(states.length,(i,j)=>{const [a,b]=states[i],[c,d]=states[j];return i===j?q(2):q(Math.abs(a-c)+Math.abs(b-d)===1?-1:0,2);});
 run(states.length,states.map(([a,b])=>degree(a)+degree(b)),W);
}
check(omissionCases>0&&highNeutral>0,"fixture did not detect omitted neutral correction");
const pow=(x,m)=>{let y=q(1);for(let i=0;i<m;i++)y=times(x,y);return y};
let configurations=0,exactThermal=0;
for(let V=1;V<=6;V++)for(const t of [q(1,2),q(7,8),q(511,512)]){
 const r=q(1,3),weights=[q(1),r,times(r,t)],site=weights.reduce(plus,z);
 let Z=z,L=z,C=z;
 for(let k=0;k<3**V;k++){
  configurations++;let n=k,p=q(1),low=0;
  for(let j=0;j<V;j++){const b=n%3;n=Math.floor(n/3);p=times(p,weights[b]);if(b===1)low++}
  Z=plus(Z,p);L=plus(L,times(p,q(low,V)));C=plus(C,times(times(p,q(low,V)),plus(q(1),neg(t))));
 }
 check(plus(Z,neg(pow(site,V)))[0]===0n,"full product pressure");
 check(plus(div(L,Z),neg(div(r,site)))[0]===0n,"soft line normalized");
 check(plus(div(C,L),neg(plus(q(1),neg(t))))[0]===0n,"KMS divisor");
 exactThermal+=3;
}
console.log(JSON.stringify({entryChecks,omissionCases,highNeutral,configurations,exactThermal}));
