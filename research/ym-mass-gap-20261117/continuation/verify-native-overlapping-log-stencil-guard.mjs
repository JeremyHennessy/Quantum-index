// Finite geometry and signed reflection corroboration for the local overlapping veto.
const L=[5,5,5,12], vols=L.reduce((a,b)=>a*b,1);
const mod=(x,n)=>((x%n)+n)%n;
function decode(i){const c=[];for(const n of L){c.push(i%n);i=Math.floor(i/n)}return c}
function id(c){return c.reduceRight((a,x,i)=>a*L[i]+x,0)}
const ids=Array.from({length:vols},(_,i)=>i);
const move=(id0,j,v)=>{const c=decode(id0);c[j]=mod(c[j]+v,L[j]);return id(c)};
const nei=ids.map(x=>L.flatMap((_,j)=>[move(x,j,-1),move(x,j,1)]));
const stats={cubeIncidence:0,componentEquivalences:0,towardReflection:0,exactGram:0,pairBounds:0,filterMargins:0};
function ck(k,b){stats[k]++;if(!b)throw Error(k+" "+stats[k]);}
function faces(x){
 const out=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const [k,l]=[0,1,2,3].filter(e=>e!==i&&e!==j);
  for(const a of [0,1])for(const b of [0,1])out.push(i+":"+j+":"+move(move(x,k,a),l,b));
 }
 return out;
}
const occ=new Map();
for(const x of ids){const f=faces(x);ck("cubeIncidence",f.length===24&&new Set(f).size===24);for(const e of f)occ.set(e,(occ.get(e)||0)+1)}
for(const ct of occ.values())ck("cubeIncidence",ct===4);
function bfs(root,usable,small=1e7,radius=1e7){
 const seen=new Set;if(!usable[root])return seen;
 const q=[[root,0]];seen.add(root);
 for(let i=0;i<q.length&&seen.size<small;i++){
  const [x,d]=q[i];if(d>=radius)continue;
  for(const y of nei[x])if(usable[y]&&!seen.has(y)){q.push([y,d+1]);seen.add(y)}
 }
 return seen;
}
let g=429;
const next=()=>g=(g*1664525+1013904223)>>>0;
for(let iter=0;iter<24;iter++){
 const width=iter%4, usable=ids.map(()=>next()%10<3+width);
 for(let trial=0;trial<20;trial++){
  const root=next()%vols;const global=bfs(root,usable).size;
  const r=decode(root);
  const dist=ids.map(x=>decode(x).reduce((s,v,j)=>{const a=Math.abs(v-r[j]);return s+Math.min(a,L[j]-a)},0));
  for(let ell=1;ell<=20;ell++){
   const neighborhood=usable.map((ok,x)=>ok&&dist[x]<=ell-1);
   ck("componentEquivalences",(global>=ell)===(bfs(root,neighborhood,ell).size>=ell));
  }
 }
}
for(const x of ids){
 const t=decode(x)[3];
 if(t<2||t>3)continue;
 const closed=id(decode(x));
 for(let stat=0;stat<4;stat++)for(const y of bfs(closed,ids.map(()=>true),1e7,stat>1?1:stat)){
  const yy=decode(y)[3];
  const rr=mod(-yy,12);
  ck("towardReflection",yy>=1&&yy<=4&&rr>=8&&rr<=11);
 }
}
// Ising-type finite transfer is an algebra fixture, not a Wilson estimate.
const T=[[3,1],[1,2]], B=Array.from({length:256},(_,i)=>Array.from({length:8},(_,j)=>(i>>j)&1));
let Z=0;const ws=B.map(c=>{const w=c.reduce((p,s,k)=>p*T[s][c[(k+1)%8]],1);Z+=w;return w});
const reflect=h=>[h[0],h[7],h[6],h[5],h[4],h[3],h[2],h[1]];
for(let seed=0;seed<40;seed++){
 const coeff=[(seed%5)-2,1-(seed%4),2+(seed%3)];
 const E=(c,x)=>((c[x]+c[x+1]+seed+x)%3)===0;
 const O=(c,x)=>c[x]?seed%3+1:-(seed%4+1);
 const D=c=>coeff.reduce((acc,w,j)=>acc+w*O(c,j+1)*Number(E(c,j+1)),0);
 let Dpair=0, maxJoint=0, maxO=0;
 for(let u=0;u<3;u++)for(let v=0;v<3;v++){
  let m=0;
  for(let k=0;k<B.length;k++){
   const c=B[k], d=reflect(c);
   if(E(c,u+1)&&E(d,v+1))m+=ws[k];
   maxO=Math.max(maxO,Math.abs(O(c,u+1)));
  }
  maxJoint=Math.max(maxJoint,m);
 }
 for(let i=0;i<B.length;i++)Dpair+=ws[i]*D(B[i])*D(reflect(B[i]));
 const cut=[[0,0],[0,0]];
 for(let x=0;x<=1;x++)for(let y=0;y<=1;y++)
 for(let z=0;z<8;z++){
  const h=[x,z&1,(z>>1)&1,(z>>2)&1,y,0,0,0];
  cut[x][y]+=D(h)*T[h[0]][h[1]]*T[h[1]][h[2]]*T[h[2]][h[3]]*T[h[3]][h[4]];
 }
 const numerator=cut.flat().reduce((a,v)=>a+v*v,0);
 ck("exactGram",Dpair===numerator);
 ck("pairBounds",Dpair<=coeff.reduce((acc,v)=>acc+Math.abs(v),0)**2*maxO**2*maxJoint);
}
// Integer comparisons for choosing guard lengths relative to physical-prefactor and filter powers.
for(let N=2;N<=100;N++)for(let q=0;q<=8;q++)for(let gamma=0;gamma<=4;gamma++){
 const ell=(5+q*gamma)*N;
 ck("filterMargins",ell>=(4+q*gamma)*N+N&&2*ell>(8+q*gamma)*N);
}
console.log(JSON.stringify(stats));
