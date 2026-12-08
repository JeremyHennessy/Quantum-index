// Exact finite incidence, packing, cap-area envelope, and counting checks.
let c={faces:0,edgeDegree:0,conflicts:0,packed:0,capEnvelope:0,counting:0};
function t(k,v){c[k]++;if(!v)throw Error(k+":"+c[k]);}
const L=[5,5,5,8], N=L.reduce((a,b)=>a*b,1);
const mod=(x,m)=>(x%m+m)%m;
function mv(x,i,s){const a=L.slice(0,i).reduce((a,b)=>a*b,1),v=Math.floor(x/a)%L[i];return x+(mod(v+s,L[i])-v)*a;}
const edge=(x,i)=>4*x+i, fs=[], e2f=Array.from({length:4*N},()=>[]);
for(let x=0;x<N;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const a=[edge(x,i),edge(x,j),edge(mv(x,i,1),j),edge(mv(x,j,1),i)];
 t('faces',new Set(a).size===4);const f=fs.length;fs.push(a);for(const e of a)e2f[e].push(f);
}
const ns=fs.map(a=>[...new Set(a.flatMap(e=>e2f[e]))]);
for(const x of e2f)t('edgeDegree',x.length===6);
for(let i=0;i<fs.length;i++){t('faces',ns[i].length<=21);for(const j of ns[i])if(j!==i)t('faces',fs[j].some(e=>!fs[i].includes(e)));}
const ex=e2f.map(a=>new Set(a.flatMap(f=>fs[f])));
let sd=88;const rnd=n=>(sd=(sd*1664525+1013904223)>>>0)%n;
function conflict(p,q){return p.mark===q.mark||p.ref.includes(q.mark)||p.dst.includes(q.mark)||q.ref.includes(p.mark)||q.dst.includes(p.mark)||ex[p.mark].has(q.mark);}
for(let r=0;r<75;r++){
 const used=new Set, start=rnd(fs.length);let p=start;used.add(p);const pt=[];
 for(let step=0;step<210;step++){const can=ns[p].filter(x=>!used.has(x));if(!can.length)break;
  const q=can[rnd(can.length)];used.add(q);
  const e=fs[q].find(v=>!fs[p].includes(v));pt.push({ref:fs[p],dst:fs[q],mark:e});p=q;
 }
 for(let i=0;i<pt.length;i++){
  let k=0;for(let j=0;j<pt.length;j++)if(i!==j&&conflict(pt[i],pt[j]))k++;
  t('conflicts',k<=204);
 }
 for(const stride of [1,2,3,5]){
  const cand=pt.filter((_,i)=>i%stride===0),take=[];
  for(const q of cand)if(!take.some(p=>conflict(p,q)))take.push(q);
  t('packed',205*take.length>=cand.length);
  for(let i=0;i<take.length;i++)for(let j=0;j<i;j++)t('packed',!conflict(take[i],take[j]));
 }
}
// Chord area/(radial coarea factor) is bounded by C min(rho,r^2/rho) <= Cr.
for(let r=1;r<=100;r++)for(let rho=1;rho<=100;rho++)t('capEnvelope',Math.min(rho*rho,r*r)<=r*rho);
// With p0=(4D)^(-2C), 2D*p0^(1/(2C))=1/2; integer powers verify the rooted-pair threshold.
for(let D=2;D<=20;D++)for(const C of [1,4,24,205,256]){
 const d=BigInt(D),k=BigInt(2*C);
 t('counting',2n**k * (2n*d)**k===(4n*d)**k);
}
console.log(JSON.stringify(c));
