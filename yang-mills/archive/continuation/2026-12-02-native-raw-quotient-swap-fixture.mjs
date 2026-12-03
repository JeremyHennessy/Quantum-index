/* Four-dimensional cochain raw-outer-preserving swap fixture.
   Face reference coefficients are integer sentinels for swap identities, not SU(2) samples. */
const assert=(c,m)=>{if(!c)throw Error(m);};
const n=7,nv=n**4,es=Array.from({length:nv*4},()=>null),faces=[];
const pos=(x,i,a=1)=>x.map((v,j)=>v+(j===i?a:0));
const vid=x=>x.reduce((m,v,i)=>m+v*n**i,0);
const eid=(x,i)=>4*vid(x)+i;
const inB=x=>x.every(q=>q>=1&&q<=2);
for(let t=0;t<nv;t++){
 const x=Array.from({length:4},(_,i)=>Math.floor(t/n**i)%n);
 for(let i=0;i<4;i++){
  const y=pos(x,i);
  if(y[i]<n)es[4*t+i]={u:t,v:vid(y),part:inB(x)&&inB(y)?1:x[0]>=5&&y[0]>=5?3:2};
 }
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(x[i]+1<n&&x[j]+1<n)
  faces.push([eid(x,i),eid(pos(x,i),j),eid(pos(x,j),i),eid(x,j)]);
}
const face=(v,f)=>f.reduce((a,e)=>a^v[e],0);
const tf=(Q,f)=>f.reduce((t,e,i)=>t+Q[e]*(i+1),0)%13-6;
let seed=0x5cc27b;
const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32);
let checks=0;
for(let run=0;run<48;run++){
 const q=new Uint8Array(es.length),qp=q.slice(),s=q.slice(),sp=q.slice(),al=q.slice(),ar=q.slice();
 const gauge=new Uint8Array(nv);
 for(let x=0;x<nv;x++)gauge[x]=rand()<.5?1:0;
 for(let e=0;e<es.length;e++)if(es[e]){
  const {u,v,part}=es[e];q[e]=Math.floor(12*rand());qp[e]=part===2?q[e]:Math.floor(12*rand());
  s[e]=rand()<.5?1:0;al[e]=part===1&&rand()<.5?1:0;ar[e]=part===3&&rand()<.5?1:0;
  sp[e]=s[e]^al[e]^ar[e]^gauge[u]^gauge[v];
 }
 const Q=q.slice(),Qp=qp.slice(),S=s.slice(),Sp=sp.slice();
 for(let e=0;e<es.length;e++)if(es[e]){
  if(es[e].part===1){Q[e]=qp[e];Qp[e]=q[e];}
  S[e]^=al[e];Sp[e]^=al[e];
  if(es[e].part===3)assert(Q[e]===q[e]&&S[e]===s[e],"literal raw exterior preserved");
  if(es[e].part===1)assert(Q[e]===qp[e]&&(S[e]^sp[e])===(gauge[es[e].u]^gauge[es[e].v]),"inner raw shift is site center only");
 }
 for(const f of faces){
  const A=f.some(e=>es[e].part===1),B=f.some(e=>es[e].part===3);assert(!(A&&B),"disjoint interacting sides");
  const energy=(Q,S)=>tf(Q,f)*(face(S,f)?-1:1);
  assert(energy(q,s)+energy(qp,sp)===energy(Q,S)+energy(Qp,Sp),"pair Gibbs energy preserved facewise");
  if(A)assert(face(S,f)===face(sp,f),"inner face signs exchanged");
  checks++;
 }
}
console.log(checks+" raw exterior/cochain swap face checks passed");
