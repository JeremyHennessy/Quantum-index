import assert from "node:assert/strict";

const f=n=>{let p=1;for(let i=2;i<=n;i++)p*=i;return p;};
const sign=n=>n%2?-1:1;
const good=(a,b,c)=>(a+b+c)%2===0&&Math.abs(a-b)<=c&&c<=a+b;
const W=(a,b,c,x,y,z)=>{
 if(!good(a,b,c)||x+y+z||Math.abs(x)>a||Math.abs(y)>b||Math.abs(z)>c)return 0;
 const [A,B,C,X,Y,Z]=[a,b,c,x,y,z].map(i=>i/2);
 let u=0;
 for(let k=0;k<=Math.min(A+B-C,A-X,B+Y);k++){
  if(C-B+X+k<0||C-A-Y+k<0)continue;
  u+=sign(k)/(f(k)*f(A+B-C-k)*f(A-X-k)*f(B+Y-k)*f(C-B+X+k)*f(C-A-Y+k));
 }
 return sign(A-B-Z)*u*Math.sqrt(f(A+B-C)*f(A-B+C)*f(-A+B+C)/f(A+B+C+1)*f(A+X)*f(A-X)*f(B+Y)*f(B-Y)*f(C+Z)*f(C-Z));
};
const cg=(n,i,m,w,v)=>{let j=i+w;return sign((n-1+j)/2)*Math.sqrt(m+1)*W(n,1,m,i,w,-j);};
const S=Array.from({length:8},()=>[]),edges=[];
for(let v=0;v<8;v++)for(let d=0;d<3;d++)if(!(v&(1<<d))){const u=v|(1<<d),i=edges.length;edges.push([v,u]);S[v].push(i);S[u].push(i);}
const faces=Array.from({length:6},(_,j)=>edges.flatMap(([u,v],i)=>((u>>(j>>1)&1)===(j&1)&&(v>>(j>>1)&1)===(j&1))?[i]:[]));
const memo=new Map();
function vc(ns,ms,w){
 const key=[...ns,...ms,...w].join();if(memo.has(key))return memo.get(key);
 let r=0;
 for(let a=-ns[0];a<=ns[0];a+=2)for(let b=-ns[1];b<=ns[1];b+=2){
 const x=[a,b,-a-b];const q=W(...ns,...x);if(!q)continue;
 for(let i of [-1,1]){
 const y=[...x],z=[0,0,0];z[w[0]]=i;z[w[1]]=-i;y[w[0]]+=i;y[w[1]]-=i;
 r+=q*W(...ms,...y)*W(...w.map(()=>1),0,...w.map(k=>z[k]),0)*cg(ns[w[0]],x[w[0]],ms[w[0]],i)*cg(ns[w[1]],x[w[1]],ms[w[1]],-i);
 }}
 memo.set(key,r);return r;
}
const local=faces.map(fs=>S.map(es=>es.flatMap((e,i)=>fs.includes(e)?[i]:[])));
function atId(j){let z=0,fs=faces[j];for(let b=0;b<16;b++){
 let c=1;for(let v=0;v<8;v++){const w=local[j][v];if(!w.length)continue;const x=w.map(i=>b&(1<<fs.indexOf(S[v][i]))?1:-1);c*=W(1,1,0,...x,0);}z+=c;
 }return z;}
const co=faces.map((_,j)=>1/atId(j));
function val(ns,ms,j){
 let prod=co[j];
 for(let v=0;v<8;v++){const w=local[j][v];if(!w.length)continue;prod*=vc(S[v].map(i=>ns[i]),S[v].map(i=>ms[i]),w);}
 return prod*faces[j].reduce((x,e)=>x*Math.sqrt((ns[e]+1)/(ms[e]+1)),1);
}

const ball=[
[0,1,1,1,1,0,1,1,0,1,1,0],
[1,1,2,1,0,0,1,1,1,1,1,0],
[2,1,1,1,1,0,1,1,0,1,1,0],
[1,1,0,1,0,0,1,1,1,1,1,0]];

const entries=faces.map((fs,i)=>{
 let e=fs[0], v=edges[e][0];const log=[];
 for(let j=0;j<4;j++){
  v=edges[e].find(x=>x!==v);const g=fs.find(f=>f!==e&&edges[f].includes(v));
  const w=local[i][v];const odd=w[1]-w[0]===2;
  log.push([v,e,g,((e>g)?-1:1)*(odd?-1:1),odd]);e=g;
 }
 return log;
});

const L=[], Ds=[];
for (let j=0;j<6;j++){
 const row=edges.map(()=>0),fs=faces[j];
 for (const [v,e,g,sgn] of entries[j]){row[e]-=sgn;row[g]-=sgn;row[S[v].find(h=>h!==e&&h!==g)]+=2*sgn;}
 L.push(row);
 let d=Array.from({length:4},()=>[0,0,0,0]);
 for(let b=0;b<16;b++){
  const s=fs.map((_,k)=>b&(1<<k)?1:-1);let c=1/32;
  for(let v=0;v<8;v++){
   const w=local[j][v];if(!w.length)continue;
   const [x,y]=w.map(k=>s[fs.indexOf(S[v][k])]);
   c*=x===y?(w[1]-w[0]===2?-1:1)*Math.sqrt(3):x===1?-1:1;
  }
  for(let a=0;a<4;a++)for(let t=0;t<4;t++)d[a][t]+=s[a]*s[t]*c;
 }
 Ds.push(d);
}

const H=edges.map((_,i)=>edges.map((_,j)=>faces.reduce((z,f,k)=>z+(f.includes(i)&&f.includes(j)?2*Ds[k][f.indexOf(i)][f.indexOf(j)]:0),0)));
const rnk=(A)=>{let a=A.map(x=>x.slice()),r=0;for(let j=0;j<a[0].length;j++){let i=a.findIndex((x,i)=>i>=r&&Math.abs(x[j])>1e-9);if(i<0)continue;[a[i],a[r]]=[a[r],a[i]];for(let t=r+1;t<a.length;t++){const k=a[t][j]/a[r][j];for(let v=j;v<a[t].length;v++)a[t][v]-=k*a[r][v];}r++;}return r;};
const M=L.map(row=>L.map(v=>row.reduce((sum,x,i)=>sum+x*H[i].reduce((z,y,j)=>z+y*v[j],0),0)));

function sumweights(p, d) {
 let z=0;
 for(let b=0;b<16;b++){
  let c=co[p], fs=faces[p],v=fs.map((_,i)=>b&(1<<i)?1:-1);
  for(let x=0;x<8;x++){
   const w=local[p][x];if(!w.length)continue;
   const [j,k]=w.map(i=>S[x][i]),o=S[x][[0,1,2].find(i=>!w.includes(i))];
   const [u,r]=[j,k].map(e=>v[fs.indexOf(e)]),[n,m,h]=[j,k,o].map(i=>d[i]);
   const a=(n+m-h)/2,b=(m+h-n)/2,c0=(h+n-m)/2,J=(n+m+h)/2;
   const sign=u===r?(w[1]-w[0]===2?-1:1):u===1?-1:1;
   c*=sign*Math.sqrt((u===r?a*J:b*c0)/(2*n*m));
  }z+=c;
 }
 return z;
}
const close=(a,b)=>assert.ok(Math.abs(a-b)<2e-10,[a,b]);
let ds=7387;
for(let k=0;k<80;k++){
 const v=edges.map(()=>{ds=(Math.imul(ds,1664525)+1013904223)>>>0;return 1+.3*ds/2**32;});
 for(let j=0;j<6;j++){
  let theta=0;
  for(const [u,e,g,sgn] of entries[j]){
   const [n,m,o]=[e,g,S[u].find(e0=>e0!==e&&e0!==g)].map(i=>v[i]);
   const a=(n+m-o)/2,b=(m+o-n)/2,c=(o+n-m)/2,J=(n+m+o)/2;
   theta+=sgn*Math.atan(Math.sqrt(b*c/(a*J)));
  }
  close(sumweights(j,v),Math.cos(theta));
 }
}
const twice=H.map(row=>row.map(x=>BigInt(Math.round(x))));
function det(A){
 const m=A.map(r=>r.slice());let d=1n,sgn=1n;
 for(let k=0;k<m.length-1;k++){
  if(!m[k][k]){const i=m.findIndex((x,i)=>i>k&&x[k]);if(i<0)return 0n;[m[k],m[i]]=[m[i],m[k]];sgn=-sgn;}
  for(let i=k+1;i<m.length;i++)for(let j=k+1;j<m.length;j++){const n=m[i][j]*m[k][k]-m[i][k]*m[k][j];assert.ok(n%d===0n);m[i][j]=n/d;}
  for(let i=k+1;i<m.length;i++)m[i][k]=0n;
  d=m[k][k];
 }
 return sgn*m.at(-1).at(-1);
}
const idx=[0,1,2,3,4,5,6,8,9];const minor=det(idx.map(i=>idx.map(j=>twice[i][j])));
assert.ok(minor>0n);
for(const u of L)for(const v of twice)assert.equal(u.reduce((s,x,i)=>s+BigInt(x)*v[i],0n),0n);
assert.equal(rnk(L),3);
const poly={};const fs=faces[4];
for(let b=0;b<16;b++){
 const s=fs.map((_,k)=>b&(1<<k)?1:-1);
 let c=1;
 for(let v=0;v<8;v++){
  const w=local[4][v];if(!w.length)continue;
  const [x,y]=w.map(k=>s[fs.indexOf(S[v][k])]);
  c*=x===y?(w[1]-w[0]===2?-1:1)*Math.sqrt(3):x===1?-1:1;
 }
 const freq=Math.abs(fs.reduce((x,e,k)=>x+s[k]*L[0][e],0));
 poly[freq]=(poly[freq]??0)+Math.round(c);
}
assert.equal(poly[2],36);assert.equal(poly[6],-4);
console.log("PASS: 480 nonuniform signed angle rows, exact D·L^T=0, rank-9 minor="+minor+", quartic symbol.");
