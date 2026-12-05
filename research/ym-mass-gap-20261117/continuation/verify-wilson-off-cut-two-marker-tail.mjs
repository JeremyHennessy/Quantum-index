// Run: node verify-wilson-off-cut-two-marker-tail.mjs
// Exact finite reflection-positive Ising proxy for the two reflection CS steps.
function sign(st,x,y){return (st&(1<<((x+4)%4+4*((y+4)%4))))?1:-1;}
const A=Array.from({length:8},()=>({m:0n,p:0n,q:0n,r:0n,s:0n}));
let states=0;
for(let st=0;st<65536;st++){
 let aligned=0;
 for(let y=0;y<4;y++)for(let x=0;x<4;x++){
  aligned+=Number(sign(st,x,y)===sign(st,x+1,y))+Number(sign(st,x,y)===sign(st,x,y+1));
 }
 const w=1n<<BigInt(aligned);
 const corners=[[1,1],[3,1],[1,3],[3,3]].map(([x,y])=>sign(st,x,y));
 const anchors=[[1,2],[3,2],[1,2],[3,2]].map(([x,y])=>sign(st,x,y));
 for(let k=0;k<A.length;k++){
  let [W,pW,rW,rpW]=corners.map((s,i)=>s===1?1+k:(k%2===0?0:2));
  const [g,pg,rg,rpg]=[2,3,0,1].map(j=>corners[j]+k*anchors[j]);
  const [f,pf]=[1,0].map(j=>corners[j]-(k%3)*anchors[j]);
  const v=A[k];
  v.m+=w*BigInt(W*f*g);
  v.p+=w*BigInt(f*pf);
  v.q+=w*BigInt(g*pg*rg*rpg);
  v.r+=w*BigInt(W*pW*rW*rpW);
  v.s+=w*BigInt(W*pW*g*pg);
 }
 states++;
}
for(const {m,p,q,r,s} of A){
 if(p<0n||q<0n||r<0n||s<0n|| m*m>p*s || s*s>q*r || m**4n>p*p*q*r)throw Error("reflection CS");
}
console.log(JSON.stringify({states,probeTriples:A.length,exactInequalities:3*A.length,nontrivialMixed:A.filter(a=>a.m!==0n).length}));
