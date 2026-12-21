import fs from 'node:fs';
const cert=JSON.parse(fs.readFileSync(process.argv[2],'utf8'))[0].cert;

function match(L){return L.length?L.slice(1).flatMap((j,k)=>match(L.slice(1).filter((_,i)=>i!==k)).map(P=>[[L[0],j],...P])):[[]]}
const M=match([0,1,2,3,4,5]),nc=M.filter(P=>!P.some(([a,b])=>P.some(([c,d])=>a<c&&c<b&&b<d)));
const mod=(x,m)=>((x%m)+m)%m;
const words=cert.witness.map(([s,w])=>[String(s).padStart(6,"0").split('').map(i=>(+i%2?9-(+i>>1):(+i>>1))),w]);
const desc=nc.map(P=>{let z=[[Array(6).fill(0),1]];for(const [i,j] of P){let a=[];for(const [t,s] of z){const x=t.slice(),y=t.slice();x[i]=1;y[j]=1;a.push([x,s],[y,-s]);}z=a;}return z;});
function setup(m,q,p){
 const B={};for(const k of [m,q]){let c=1n;B[k]=[];for(let i=0;i<=k;i++){B[k][i]=mod(Number(c%BigInt(p))*((k-i)%2?-1:1),p);c=c*BigInt(k-i)/BigInt(i+1);}}
 return B;
}
function cycles(P,Q,m,q){
 const es=[...Q.map(e=>[...e,q]),...P.map(e=>[...e,m])],old=new Set(), result=[];
 for(let start=0;start<es.length;start++){
  if(old.has(start))continue;
  let pos=start,src=es[start][0],out=[];
  do{const [i,j,w]=es[pos], target=src===i?j:i;out.push([src,target,w,src<target||w%2===0?1:-1]);old.add(pos);const step=es.findIndex((e,k)=>k!==pos&&e.slice(0,2).includes(target));src=target;pos=step;}while(pos!==start);
  result.push(out);
 }
 return result;
}
function coef(cyc,t,B,p){
 let z=1;
 for(const E of cyc){let h=0;const log=Math.round(Math.log(p)/Math.log(3)), wmax=Math.max(...E.map(x=>x[2])), step=3**Math.max(0,Math.round(Math.log(wmax)/Math.log(3))-log+1);for(let x=0;x<=E[0][2];x+=step){
  let y=x,a=1;for(let j=0;j<E.length;j++){const [u,v,w,s]=E[j];if(y<0||y>w){a=0;break;}a=mod(a*s*B[w][y],p);y=t[v]-w+y;}
  if(y===x)h=mod(h+a,p);
 }z=mod(z*h,p);}
 return z;
}
const coeffList=(m,q,P,Q,B,p)=>{const W=cycles(P,Q,m,q), cache=new Map();
 return desc.map(D=>{let z=0;for(const [t,w] of words)for(const [d,s] of D){
  const k=t.map((u,i)=>u+d[i]),K=k.join(',');
  let x=cache.get(K);if(x===undefined){x=coef(W,k.map(a=>a*q),B,p);cache.set(K,x);}
  z=mod(z+w*s*x,p);
 }return z;});};

let assertions=0;
const check=(v,s)=>{if(!v)throw Error(s);assertions++};
const picks=[[0,0],[0,1],[0,3],[0,4],[1,4]], out=[];
function direct(P,Q,n,q,B,t){
 let z=0,step=q/3; // m is nine times q, modulus 81 forces all complementary high slots to be multiples of q/3.
 for(let x=0;x<=q;x+=step)for(let y=0;y<=q;y+=step)for(let u=0;u<=q;u+=step){
  const low=[x,y,u],v=t.slice();let a=1;
  for(let l=0;l<3;l++){const [i,j]=Q[l],h=low[l];v[i]-=h;v[j]-=q-h;a=a*B[q][h]%81;}
  for(const [i,j] of P){if(v[i]<0||v[i]>n||v[i]+v[j]!==n){a=0;break;}a=a*B[n][v[i]]%81;}
  z=mod(z+a,81);
 }return z;
}
for(const q of [27,81,729]) {
 const m=9*q,B=setup(m,q,81);
 const mat=picks.map(([i,j])=>{
  const v=coeffList(m,q,M[i],M[j],B,81);
  const t=desc.map(D=>{let z=0;for(const [a,w] of words)for(const [d,s] of D){z=mod(z+w*s*direct(M[i],M[j],m,q,B,a.map((x,j)=>(x+d[j])*q)),81);}return z;});
  for(let l=0;l<5;l++)check(t[l]===v[l],'independent coefficient extraction');
  return v;
 });
 if(out.length)check(JSON.stringify(mat)===JSON.stringify(out[0]),'stable residues');out.push(mat);
}
const M0=out[0];let det=0;
function det5(left,a,s){if(!left.length){det=mod(det+a*s,81);return;}
 const j=5-left.length;for(let i=0;i<left.length;i++)det5(left.filter((_,r)=>r!==i),a*M0[j][left[i]]%81,s*(i%2?-1:1));}
det5([0,1,2,3,4],1,1);
check(det%3!==0,'leakage matrix full unit rank');
console.log(JSON.stringify({assertions,mat:M0,det,periodicScales:[27,81,729]}));
