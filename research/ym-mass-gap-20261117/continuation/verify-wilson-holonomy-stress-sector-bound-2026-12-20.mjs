"use strict";
let count=0;function ck(x,m="assertion"){if(!x)throw Error(m);count++}
const H=8, n=16,sign=(h,c)=>(((((h&c)>>2)^((h&c)>>1)^(h&c))&1)?-1n:1n);
const M=f=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mat=(a,b)=>M((i,j)=>a[i].reduce((v,x,k)=>v+x*b[k][j],0n)), tr=a=>a.reduce((s,r,i)=>s+r[i],0n);
let seed=591;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>16};
let vanishing=0,nonzero=0;
for(let fixture=0;fixture<30;fixture++){
 const param=Array.from({length:32},()=>BigInt(1+rnd()%9));
 const raw=M((i,j)=>param[((i>>3)*2+(j>>3))*8+((i^j)&7)]);
 const A=fixture===0?M(()=>1n):mat(raw,M((i,j)=>raw[j][i]));
 const N=mat(A,A),T4=mat(N,N);
 const o=[BigInt((rnd()%7)-3),BigInt(2+rnd()%5)];
 const B=mat(M((i,j)=>A[i][j]*o[j>>3]),A),
       C4=mat(M((i,j)=>A[i][j]*o[j>>3]**4n),A),
       C8=mat(M((i,j)=>A[i][j]*o[j>>3]**8n),A);
 const z=tr(T4);
 let left=0n,src=0n,ref4=0n,full8=0n,zHat=0n,wedge=0n;
 let fluxBound=0n,thermalRef4=0n;const h=BigInt(H);
 for(let c=0;c<H;c++)for(let x=0;x<n;x++){
  const rawTrace=Array.from({length:H},(_,g)=>sign(g,c)*T4[x][x^g]).reduce((a,b)=>a+b,0n);
  if(c)fluxBound+=rawTrace*o[x>>3]**2n;
  else thermalRef4+=rawTrace*o[x>>3]**4n;
 }
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){
  const nf=Array.from({length:H},(_,c)=>Array.from({length:H},(_,g)=>sign(g,c)*N[x][y^g]).reduce((a,b)=>a+b,0n));
  const bf=Array.from({length:H},(_,c)=>Array.from({length:H},(_,g)=>sign(g,c)*B[x][y^g]).reduce((a,b)=>a+b,0n));
  let A2=0n,B2=0n,AB=0n,w=0n;
  for(let g=0;g<H;g++){A2+=N[x][y^g]**2n;B2+=B[x][y^g]**2n;AB+=N[x][y^g]*B[x][y^g]}
  ck(nf.reduce((q,a)=>q+a*a,0n)===h*A2);ck(bf.reduce((q,a)=>q+a*a,0n)===h*B2);
  ck(nf.reduce((q,a,i)=>q+a*bf[i],0n)===h*AB);
  for(let i=0;i<H;i++)for(let j=i+1;j<H;j++)w+=(nf[i]*bf[j]-nf[j]*bf[i])**2n;
  ck(w===h*h*(A2*B2-AB**2n));ck(w>=0n);wedge+=w;
  // Choose the trivial Fourier ratio, subtract the exact least-squares optimum.
  ck(A2*(A2*bf[0]**2n-2n*AB*bf[0]*nf[0]+B2*nf[0]**2n)>=(A2*B2-AB**2n)*nf[0]**2n);
  const c4=C4[x].slice(y&~7,(y&~7)+8).reduce((a,b)=>a+b,0n);
  ck(bf[0]**4n<=c4*nf[0]**3n,"weighted Jensen");
  ck(C4[x][y]**2n<=N[x][y]*C8[x][y],"original path Jensen");
  const rr=nf.slice(1).reduce((s,g)=>s+g*g,0n);ck(rr<=7n*nf[0]**2n);
  left+=rr;src+=bf.slice(1).reduce((s,g)=>s+g*g,0n);ref4+=nf[0]*c4;full8+=N[x][y]*C8[x][y];zHat+=nf.reduce((s,v)=>s+v*v,0n);
 }
 ck(zHat===z*h*h);
 ck(src<=h*fluxBound,"charged HS source bound failed");
 ck(ref4===h*thermalRef4,"neutral fourth moment mismatch");
 ck(ref4**2n<=z*full8*h**4n,"normalization bound");
 if(wedge===0n)vanishing++;else nonzero++;
 if(fixture===0)ck(left===0n&&src===0n&&wedge===0n);
}
ck(nonzero>0&&vanishing>0);
const L=4,V=L**3,pow=[1,L,L*L];
const coord=(n,i)=>Math.floor(n/pow[i])%L,step=(n,i)=>n+pow[i]*(coord(n,i)===L-1?1-L:1), N=V*3;
const flag=[];
for(let n=0;n<V;n++)for(let i=0;i<3;i++){
  flag.push({v:[n,step(n,i)],edges:[n*3+i]});
  for(let j=i+1;j<3;j++)flag.push({v:[n,step(n,i),step(n,j),step(step(n,i),j)],edges:[n*3+i,n*3+j,step(n,j)*3+i,step(n,i)*3+j]});
}
const linkGroups=Array.from({length:N},()=>[]), at=Array.from({length:V},()=>[]);
for(const [i,f]of flag.entries()){
 for(const v of f.v)at[v].push(i);
 for(const e of f.edges)linkGroups[e].push(i);
}
let maxdegree=0,winding=0,noWinding=0,gaugeEdges=0;
for(const [k,f]of flag.entries()){
 const near=new Set(f.v.flatMap(v=>at[v]));near.delete(k);
 maxdegree=Math.max(maxdegree,near.size);ck(near.size<=72);
 for(let i=0;i<3;i++)ck(new Set(f.edges.filter(e=>e%3===i).map(e=>coord(Math.floor(e/3),i))).size<=1,"one group crosses multiple cuts");
}
for(let t=0;t<1000;t++){
 const chosen=flag.map((f,k)=>t<2?false:rnd()%100<t%55);
 if(t===0)for(let e=0;e<N;e++)if(e%3===0&&Math.floor(e/3)<L)chosen[linkGroups[e][0]]=true;
 const gb=Array.from({length:V},()=>[]);
 for(let e=0;e<N;e++)if(linkGroups[e].some(f=>chosen[f])){
  const i=e%3,n=Math.floor(e/3),w=step(n,i),tw=coord(n,i)===L-1?1<<i:0;
  gb[n].push([w,tw,e]);gb[w].push([n,tw,e]);
 }
 const seen=new Int8Array(V);seen.fill(-1);
 for(let root=0;root<V;root++)if(seen[root]===-1){
  const Q=[root],all=new Set();seen[root]=0;let classes=0;
  for(let a=0;a<Q.length;a++)for(const [w,g,e]of gb[Q[a]]){
   const u=seen[Q[a]]^g;all.add(e);
   if(seen[w]===-1){seen[w]=u;Q.push(w)}else classes|=u^seen[w]
  }
  for(let j=0;j<3;j++)if(classes&(1<<j)){
   const planes=new Set([...all].filter(e=>e%3===j).map(e=>coord(Math.floor(e/3),j)));
   const covering=new Set([...all].flatMap(e=>linkGroups[e].filter(k=>chosen[k])));
   ck(planes.size===L&&covering.size>=L);winding++;
  }else{
   noWinding++;
   for(const e of all){
    const i=e%3,n=Math.floor(e/3),w=step(n,i),tw=i===j&&coord(n,i)===L-1?1:0;
    ck(((seen[n]^seen[w])>>j&1)===tw,"exact untwisting failed");
    const local1=rnd()&1,local2=rnd()&1;
    ck((local1^local2^tw)===(local1^(seen[n]>>j&1)^local2^(seen[w]>>j&1)));
    gaugeEdges++;
   }
  }
 }
}
ck(winding>0&&noWinding>0&&gaugeEdges>0);
console.log(JSON.stringify({assertions:count,exactSymmetricMatrixCases:30,nonzeroWedges:nonzero,vanishingWedges:vanishing,topologyCases:1000,maxdegree,winding,noWinding,gaugeEdges,probabilityBoundAtGate:[288,2048]}));
