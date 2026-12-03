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

function barg(ns,ms,j){
 let v=2;
 for(let u=0;u<8;u++){
 const w=local[j][u];if(!w.length)continue;
 const x=S[u][w[0]],y=S[u][w[1]],z=S[u][[0,1,2].find(i=>!w.includes(i))];
 const n=ns[x],m=ns[y],o=ns[z],a=(n+m-o)/2,b=(m+o-n)/2,c=(o+n-m)/2,J=a+b+c;
 const u1=ms[x]-n,u2=ms[y]-m;
 const num=u1===1?(u2===1?(a+1)*(J+2):b*(c+1)):(u2===1?c*(b+1):a*(J+1));
 v*=Math.sqrt(num/(2*(n+1)*(m+1)));
 if(u1===1&&u2===-1)v=-v;
 }
 return v*faces[j].reduce((x,e)=>x*Math.sqrt((ns[e]+1)/(ms[e]+1)),1);
}

const close=(a,b)=>assert.ok(Math.abs(a-b)<2e-10,[a,b]);
for(let q=0;q<=24;q+=2){
 const ps=ball.map(r=>r.map(n=>n+q));
 const x=3*(q+2)**2/(32*(q+1)**1.5*Math.sqrt(q+3));
 const y=3*(q+2)**2/(32*(q+1)*(q+3));
 const z=(q+2)**2/(32*(q+1)**2);
 const targets=[x,y,x,z];
 let product=1;
 for(let i=0;i<4;i++){
   const a=val(ps[i],ps[(i+1)%4],2), b=barg(ps[i],ps[(i+1)%4],2);
   close(a,val(ps[(i+1)%4],ps[i],2));
   close(Math.abs(a),targets[i]);close(Math.abs(b),targets[i]);
   product*=a;
 }
 close(product,-x*x*y*z);
}
const [a,,c]=ball;
let sum=0,abss=0,channels=0;
for(let j=0;j<16;j++){
 const m=a.slice();for(let i=0;i<4;i++)m[faces[2][i]]+=j&(1<<i)?1:-1;
 if(m.some(x=>x<0)||!S.every(es=>good(...es.map(e=>m[e])))||faces[2].some(e=>Math.abs(m[e]-c[e])!==1))continue;
 const v=val(a,m,2)*val(m,c,2);
 close(Math.abs(v),Math.sqrt(3)/64);sum+=v;abss+=Math.abs(v);channels++;
}
assert.equal(channels,4);close(sum,0);close(abss,Math.sqrt(3)/16);

const tree=[0,1,2,3,4,6,7], extra=edges.map((_,i)=>i).filter(i=>!tree.includes(i));
const pop=x=>((x&1)>0)+((x&2)>0)+((x&4)>0);
const area=faces.map(fs=>{
 let row=extra.map(()=>0), v=edges[fs[0]][0],e=fs[0];
 for(let j=0;j<4;j++){
  const a=edges[e],i=extra.indexOf(e);if(i>=0)row[i]=pop(v)%2===0?1:-1;
  v=a[0]===v?a[1]:a[0];e=fs.find(l=>l!==e&&edges[l].includes(v));
 }
 return row;
});
const d=extra.length;
const A=extra.map((_,i)=>extra.map((_,j)=>area.reduce((u,o)=>u+o[i]*o[j],0)));
const B=A.map((r,i)=>[...r,...r.map((_,j)=>+(i===j))]);
for(let k=0;k<d;k++){
 const z=B[k][k];for(let i=0;i<2*d;i++)B[k][i]/=z;
 for(let j=0;j<d;j++)if(j!==k){const a=B[j][k];for(let i=0;i<2*d;i++)B[j][i]-=a*B[k][i];}
}
const G=B.map(x=>x.slice(d));
function deriv(ns){
 let v=0,h=G.map(row=>row.map(()=>0)); const norm=Math.sqrt(ns.reduce((a,b)=>a*(b+1),1));
 function go(m){
   if(m.length===ns.length){let t=norm;for(const es of S)t*=W(...es.map(e=>ns[e]),...es.map(e=>m[e]));
     v+=t;
     for(let i=0;i<d;i++)for(let j=0;j<d;j++)h[i][j]-=t*m[extra[i]]*m[extra[j]];return;
   }
   for(let w=-ns[m.length];w<=ns[m.length];w+=2)go([...m,w]);
 }
 go([]);return {v,h,contract:G.reduce((u,r,i)=>u+r.reduce((w,x,j)=>w+x*h[j][i],0),0)};
}

const vv=ball.map(deriv);
[4,2*Math.sqrt(3),0,2].forEach((x,i)=>close(vv[i].v,x));
close(G[2][3],-1/6);
for(let i=0;i<d;i++)for(let j=0;j<d;j++)close(vv[2].h[i][j], (i===2&&j===3)||(i===3&&j===2)?-4/Math.sqrt(3):0);
close(1.5*vv[2].contract,2/Math.sqrt(3));
console.log("PASS: 52 lifted recouplings in independent bases, four exact-cancelling paths, plus full cube Laplace geometry and Hessian.");
