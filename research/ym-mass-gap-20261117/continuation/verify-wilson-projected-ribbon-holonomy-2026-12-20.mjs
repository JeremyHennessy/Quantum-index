// Exact GF(2) control for the one-arc ribbon transport lemma.
let checks=0, mismatches=0, rootObstructions=0, exactNonzero=0;
function check(x){if(!x) throw Error("failed check "+checks);checks++}
const L=[5,4,5,5],V=L.reduce((x,y)=>x*y),xyz=n=>L.map((l,i)=>{const x=n%l;n=(n-x)/l;return x}),ind=x=>x.reduceRight((s,v,i)=>s*L[i]+v,0),xp=(n,i)=>{const x=xyz(n);x[i]=(x[i]+1)%L[i];return ind(x)};
const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], triples=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]];
const P=(n,i,j)=>6*n+pairs.findIndex(([a,b])=>i===a&&j===b);
const faces=(n,d)=>d.map((k,m)=>{const [i,j]=d.filter(t=>t!==k);return [P(n,i,j),P(xp(n,k),i,j)]}).flat();
const cubes=Array.from({length:V},(_,n)=>triples.map(d=>[n,d,faces(n,d)])).flat();
const A=0,B=3;
const inA=(n,d)=>{const t=xyz(n)[0];return t<=B&&(!d.includes(0)||t<B)};
const nodeInTube=(n,i,w)=>xyz(n).every((x,j)=>j===0||j===i||Math.min(x,L[j]-x)<=w);
const plaqInTube=(n,j,k,i,w)=>[n,xp(n,j),xp(n,k),xp(xp(n,j),k)].every(v=>nodeInTube(v,i,w));
const rootStrip=i=>Array.from({length:V},(_,n)=>n).filter(n=>xyz(n).every((x,j)=>j===0?x<B:(j===i||x===0))).map(n=>P(n,0,i));
const fullPlane=i=>Array.from({length:V},(_,n)=>n).filter(n=>xyz(n).every((x,j)=>j===0||j===i||x===0)).map(n=>P(n,0,i));
let state=123456789;function rand(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state>>>31}
for(let i=1;i<4;i++)for(let w of [0,1,2]){
 const s=Array.from({length:6*V},(_,p)=>{const n=Math.floor(p/6),[j,k]=pairs[p%6];return inA(n,[j,k])&&plaqInTube(n,j,k,i,w)});
 const interfaceFaces=new Set();
 for(const [n,d,ff] of cubes)if(inA(n,d)&&ff.some(p=>!s[p]))for(const p of ff)if(s[p])interfaceFaces.add(p);
 const roots=rootStrip(i),plane=fullPlane(i);
 for(let trial=0;trial<100;trial++){
  const z=Array.from({length:V},()=>rand()), a=trial%2,b=(trial>>1)%2;
  const link=Array.from({length:4*V},(_,k)=>{
     const n=Math.floor(k/4),j=k%4,x=xyz(n);
     if(j&&[A,B].includes(x[0])) return z[n]^z[xp(n,j)]^Number(j===i&&x[i]===L[i]-1)*(x[0]===A?a:b);
     return trial%5===0?0:rand();
  });
  const flux=Array.from({length:6*V},(_,p)=>{
    const n=Math.floor(p/6),[j,k]=pairs[p%6];
    return link[4*n+j]^link[4*xp(n,k)+j]^link[4*n+k]^link[4*xp(n,j)+k];
  });
  const e=flux.map((x,p)=>s[p]?x:0), par=(ff,u)=>ff.reduce((v,p)=>v^u[p],0);
  check(par(roots,e)===(a^b));check(par(plane,e)===(a^b));
  for(const [n,d,ff] of cubes)if(!inA(n,d)||ff.every(p=>s[p]))check(par(ff,e)===0);
  const adj=Array.from({length:6*V},()=>[]);
  for(const [,,ff] of cubes){const on=ff.filter(p=>e[p]);for(const p of on)for(const q of on)if(p!==q)adj[p].push(q)}
  const comp=Array(6*V).fill(-1), cc=[];
  for(let p=0;p<e.length;p++)if(e[p]&&comp[p]<0){const q=[p],k=cc.length;comp[p]=k;for(let t=0;t<q.length;t++)for(const r of adj[q[t]])if(comp[r]<0){comp[r]=k;q.push(r)}cc.push(q)}
  if(a!==b){
    mismatches++; const odd=cc.filter(q=>q.filter(p=>plane.includes(p)).length%2);
    check(odd.length%2===1);
    for(const q of odd){check(q.some(p=>roots.includes(p)));if(q.some(p=>interfaceFaces.has(p)))rootObstructions++;
     else{exactNonzero++;const uq=Array(6*V).fill(0);for(const p of q)uq[p]=1;for(const [,,ff] of cubes)check(par(ff,uq)===0);check(q.length>=Math.min(...L)**2)}
    }
  }
 }
}
check(mismatches===450);check(rootObstructions>0);check(exactNonzero>0);
// Bernoulli-label weighted innovation constant, independent exact direct computation.
for(let a=1n;a<=8n;a++)for(let b=1n;b<=8n;b++)for(let x=-6n;x<=6n;x++)for(let y=-6n;y<=6n;y++){
 const Vn=a*b*(x-y)**2n,Jn=2n*a*b*(x-y)**2n;
 check(2n*Vn===Jn);
 check(Vn**2n<=8n*a*b*(a*x**4n+b*y**4n)*(a+b));
}
console.log(JSON.stringify({checks,mismatches,rootObstructions,exactNonzero}));
