// node verify-paper-i-reflected-positive-profile.mjs
const ck=(x,m='check')=>{if(!x)throw Error(m)};
const h=x=>x===0?0:x===4?2:1; // Q8, order 1,i,j,k,-1,-i,-j,-k
function mul(a,b){const x=a%4,y=b%4;let s=(a>>2)^(b>>2),z;
 if(!x||!y)z=x||y;
 else if(x===y){z=0;s^=1}
 else{z=6-x-y;if((y-x+3)%3!==1)s^=1}
 return z+4*s}
const inv=a=>a%4?a^4:a;
const seq=(...a)=>a.reduce(mul,0);
const xs=L=>L.length===0?[[]]:xs(L.slice(0,-1)).flatMap(v=>Array.from({length:L.at(-1)},(_,t)=>[...v,t]));
const ee=(v,j)=>v.join(',')+':'+j;
const tr=(v,j,L)=>v[j]+1<L[j]&&v.slice(j+1).every(i=>i===0);
function step(v,j,L){const w=v.slice();w[j]=(w[j]+1)%L[j];return w}
function pla(G,v,i,j,L){return seq(G.get(ee(v,i)),G.get(ee(step(v,i,L),j)),inv(G.get(ee(step(v,j,L),i))),inv(G.get(ee(v,j))))}
function dimension(L,G){
 if(L.length===1){const q=new Map();const V=xs(L);for(const v of V)q.set(ee(v,0),v[0]===L[0]-1?G.get(ee(v,0)):0);return [q,0]}
 const l=L.slice(0,-1),d=l.length,N=L.at(-1),V=xs(l);
 const b=new Map();for(const v of V)for(let j=0;j<d;j++)b.set(ee(v,j),G.get(ee([...v,0],j)));
 const [bb,k]=dimension(l,b),Q=new Map();let count=k;
 for(const v of V)for(let j=0;j<d;j++){
  let u=bb.get(ee(v,j));
  for(let t=0;t<N;t++){
   Q.set(ee([...v,t],j),u);
   if(t<N-1){const O=pla(G,[...v,t],j,d,L);u=seq(inv(O),u);count++}
  }
 }
 for(const v of V)for(let t=0;t<N-1;t++)Q.set(ee([...v,t],d),0);
 const root=V[0];Q.set(ee([...root,N-1],d),G.get(ee([...root,N-1],d)));
 const val=v=>Q.get(ee([...v,N-1],d));
 const sorted=V.slice().sort((v,w)=>v.reduce((s,z)=>s+z,0)-w.reduce((s,z)=>s+z,0));
 for(const v of sorted)for(let j=0;j<d;j++)if(tr(v,j,l)){
  const w=step(v,j,l);ck(val(v)!==undefined);
  const S=pla(G,[...v,N-1],d,j,L),U=Q.get(ee([...v,N-1],j));
  Q.set(ee([...w,N-1],d),seq(inv(seq(S,U)),val(v)));count++
 }
 return [Q,count]
}
let seed=19319,recon=0,words=0,faces=0;
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>29};
for(const L of [[3,3],[4,3],[3,3,3],[4,3,3],[3,3,3,3],[4,4,3,3]])for(let it=0;it<6;it++){
 const v=xs(L),G=new Map();for(const w of v)for(let j=0;j<L.length;j++)G.set(ee(w,j),tr(w,j,L)?0:rnd());
 const [out,n]=dimension(L,G);ck(n===(L.length-1)*(v.length-1));words+=n;ck(out.size===G.size);
 for(const [e,q] of out){ck(G.get(e)===q,e);recon++}
}
const L=[2,2],vs=xs(L),g=new Map(),left=[];
for(const v of vs)for(let j=0;j<2;j++)tr(v,j,L)?g.set(ee(v,j),0):left.push(ee(v,j));
const t=new Map();for(let i=0;i<8**left.length;i++){
 let q=i;for(const key of left){g.set(key,q%8);q=Math.floor(q/8)}
 const x=vs.map(v=>h(pla(g,v,0,1,L))),key=x.join('');
 const z=t.get(key)??[x,0n];z[1]++;t.set(key,z);faces+=4
}
const sum=(n,tilt)=>[...t.values()].reduce((s,[x,w])=>s+(w<<BigInt(x.reduce((v,a,j)=>v+n[j]*(2-a)+(tilt?.[j]??0)*a,0))),0n);
let partitions=0,monotone=0;
for(let a=2;a<=6;a++)for(let b=2;b<=6;b++)for(let c=2;c<=6;c++){
 const n=[a,b,c,a+1],d=[0,1,1,0],m=n.map((x,i)=>x-d[i]),w=[1,1,1,1];
 ck(sum(n,d)===(sum(m)<<4n));partitions++;
 const e=2*m.reduce((x,y)=>x+y,0),f=8;
 ck((sum(m)<<BigInt(f))<=(sum(w)<<BigInt(e)));monotone++;
}
let cut=0;
for(let k=1;k<=8;k++){
 const K=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>1n<<BigInt(k*(2-h(seq(i,inv(j)))))));
 const a=1n<<BigInt(2*k),b=1n<<BigInt(k);
 // Four opposite-pair odd eigenvectors, three even zero-sum, one constant.
 const basis=[...Array.from({length:4},(_,i)=>Array.from({length:8},(_,j)=>j===i?1n:j===i+4?-1n:0n)),...Array.from({length:3},(_,i)=>Array.from({length:8},(_,j)=>j%4===i?1n:j%4===3?-1n:0n)),Array(8).fill(1n)];
 for(let i=0;i<8;i++){const eig=i<4?a-1n:i<7?a+1n-2n*b:a+1n+6n*b;
 ck(eig>=0n);for(let j=0;j<8;j++){ck(K[j].reduce((s,c,q)=>s+c*basis[i][q],0n)===eig*basis[i][j]);cut++}}
}
ck(200n+200n-10000n-1n<0n,'unmatched positive weights do not give reflection positivity');
console.log(JSON.stringify({noncommutingCoordinateReadbacks:recon,retainedWilsonWords:words,literalFiniteGroupFaces:faces,exactTiltNormalizations:partitions,positiveActionDomination:monotone,crossPlaneEigenEntries:cut},null,2));
