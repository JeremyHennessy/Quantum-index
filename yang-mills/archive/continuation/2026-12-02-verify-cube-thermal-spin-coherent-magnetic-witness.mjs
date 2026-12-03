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

const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-9,[x,y]);
for(let i=0;i<6;i++){
 const fs=faces[i], ns=edges.map(()=>12);
 const weights=Array.from({length:16},(_,b)=>{
  const shift=fs.map((_,k)=>b&(1<<k)?1:-1), ms=ns.map((x,j)=>x+(fs.includes(j)?shift[fs.indexOf(j)]:0));
  let lead=co[i]/64,coef=co[i];
  for(let v=0;v<8;v++){
    const w=local[i][v];if(!w.length)continue;
    const [x,y]=w.map(k=>S[v][k]),o=S[v][[0,1,2].find(k=>!w.includes(k))];
    const u=shift[fs.indexOf(x)],r=shift[fs.indexOf(y)], same=u===r;
    const A=(ns[x]+ms[x])/2+1,B=(ns[y]+ms[y])/2+1,C=ns[o]+1;
    const a=(A+B-C)/2,b=(B+C-A)/2,c=(C+A-B)/2,j=(A+B+C)/2;
    let p=same?Math.sqrt(3):u===1?-1:1;
    if(same&&w[1]-w[0]===2)p=-p;
    lead*=p;
    const t=same?a*j:b*c;
    coef*=Math.sign(p)*Math.sqrt(t/(2*(ns[x]+1)*(ns[y]+1)));
  }
  coef*=fs.reduce((x,e)=>x*Math.sqrt((ns[e]+1)/(ms[e]+1)),1);
  close(Math.abs(coef),Math.abs(val(ns,ms,i)));
  return lead;
 });
 close(weights.reduce((r,x)=>r+x,0),1);
 close(weights.reduce((r,x)=>r+Math.abs(x),0),7/4);
}
console.log("PASS: 96 compact cube face entries, 6 common-phase signed row sums and 6 absolute row sums.");
