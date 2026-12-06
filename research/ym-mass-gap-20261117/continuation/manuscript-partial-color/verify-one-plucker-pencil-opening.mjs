
const abs=n=>n<0n?-n:n;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a};
const norm=v=>{let g=v.reduce(gcd,0n);if(!g)throw Error("zero");if(v[3]<0n)g=-g;return v.map(n=>n/g)};
const dot=(a,v)=>a.reduce((s,n,j)=>s+n*v[j],0n);
const same=(a,b)=>a.toString()===b.toString();
const uniq=a=>[...new Map(a.map(v=>[v.toString(),v])).values()];
const actual=(x,y,z)=>[BigInt(x),BigInt(y),BigInt(z),1n];
const cube=[actual(0,0,0),actual(8,0,0),actual(8,8,0),actual(0,8,0),actual(0,0,8),actual(8,0,8),actual(8,8,8),actual(0,8,8)];
const start=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]].map(f=>f.map(j=>cube[j]));
const add=(a,b)=>a.map((x,j)=>x+b[j]), neg=a=>a.map(x=>-x), sc=(a,k)=>a.map(x=>k*x), c=k=>[0n,0n,0n,BigInt(k)], less=(a,k)=>add(c(k),neg(a)), more=(a,k)=>add(a,c(-k));
const o=[c(8),[1n,0n,0n,0n],[-1n,-1n,-1n,16n],[0n,1n,0n,0n],[0n,0n,1n,0n],c(0)];
const close=o.map(x=>less(x,8));let m=c(0);const slack=o.map((x,j)=>{m=add(m,neg(close[j]));const a=m;m=add(m,x);return a;});
function clip(poly,P){
 if(!poly.length)return [[],[]];
 const vs=uniq(poly.flat()), ds=new Map(vs.map(v=>[v.toString(),dot(P,v)]));
 const d=v=>ds.get(v.toString());
 if(vs.every(v=>d(v)>=0n))return [poly,[]];
 if(vs.every(v=>d(v)<=0n))return [[],poly];
 const cap=[];const halves=[[],[]];
 function push(g,v){if(!g.length||!same(g[g.length-1],v))g.push(v);}
 for(const face of poly){
  const gs=[[],[]];
  for(let j=0;j<face.length;j++){
   const p=face[j],q=face[(j+1)%face.length],u=d(p),v=d(q);
   if(u>=0n)push(gs[0],p);
   if(u<=0n)push(gs[1],p);
   if(u===0n)cap.push(p);
   if(u*v<0n){const w=norm(p.map((x,i)=>u*q[i]-v*x));cap.push(w);for(const g of gs)push(g,w);}
  }
  for(let k=0;k<2;k++){const g=gs[k];if(g.length>1&&same(g[0],g.at(-1)))g.pop();if(g.length>=3)halves[k].push(g);}
 }
 const points=uniq(cap);if(points.length<3)throw Error("bad section");
 const coords=[0,1,2].filter(j=>j!==P.findIndex((x,j)=>j<3&&x!==0n));if(coords.length!==2)throw Error("normal");
 const D=points.reduce((a,p)=>a*p[3]/gcd(a,p[3]),1n), count=BigInt(points.length);
 const C=coords.map(j=>points.reduce((s,p)=>s+p[j]*(D/p[3]),0n));
 const centered=v=>coords.map((j,i)=>v[j]*D*count-C[i]*v[3]);
 const side=([x,y])=>y>0n||y===0n&&x>=0n?0:1;
 points.sort((p,q)=>{const a=centered(p),b=centered(q);const s=side(a)-side(b);if(s)return s;const t=a[0]*b[1]-a[1]*b[0];return t>0n?-1:t<0n?1:0;});
 for(const h of halves)h.push(points);
 return halves;
}
function intersect(p,conds){for(const a of conds)p=clip(p,a)[0];return p;}
function diff(p,conds){const fs=[];for(const a of conds){let bad;[p,bad]=clip(p,a);if(bad.length)fs.push(bad);if(!p.length)break;}return [p,fs];}
const det=(p,q,r,s)=>{
 const g=(v,w,j,k)=>v[j]*w[k]-v[k]*w[j];
 return g(p,q,0,1)*g(r,s,2,3)-g(p,q,0,2)*g(r,s,1,3)+g(p,q,0,3)*g(r,s,1,2)
 +g(p,q,1,2)*g(r,s,0,3)-g(p,q,1,3)*g(r,s,0,2)+g(p,q,2,3)*g(r,s,0,1);
};
const frac=(a,b)=>{let g=gcd(a,b);return [a/g,b/g]};
const plus=([a,b],[c,d])=>frac(a*d+b*c,b*d);
const vsum=ps=>ps.reduce((v,p)=>plus(v,volume(p)),[0n,1n]);
function volume(p){if(!p.length)return [0n,1n];let v=[0n,1n],p0=p[0][0];
 for(const face of p)for(let j=1;j+1<face.length;j++){const w=[p0,face[0],face[j],face[j+1]];v=plus(v,frac(abs(det(...w)),6n*w.reduce((a,b)=>a*b[3],1n)));}
 return v;
}
const ambient=intersect(start,[...o,...close,...slack]);
const pair=(l,u)=>[more(o[l],7),more(close[u],7),...slack.slice(l+1,u).map(v=>more(v,7))];
const tr=a=>{const os=o.slice(a,a+3),net=add(os.reduce(add,c(0)).map(n=>2n*n),c(-24));let t=c(0);
 return os.map(v=>{const p=less(add(net,sc(add(less(v,8),neg(t)),2n)),2);t=add(t,more(sc(v,2n),8));return p;});};
const cycs=[...Array.from({length:5},(_,i)=>pair(i,i+1)),pair(0,5),tr(0),tr(1),tr(2)];
let cells=[ambient],removed=[];
for(const cond of cycs){const newcells=[];for(const p of cells){const [yes,no]=diff(p,cond);if(yes.length)removed.push(yes);newcells.push(...no);}cells=newcells;}
const vc=vsum(removed);let vp=[0n,1n];const detail=[];
for(let l=0;l<6;l++)for(let u=l+1;u<6;u++){
 let got=[];const next=[];
 for(const p of cells){const [yes,no]=diff(p,pair(l,u));if(yes.length)got.push(yes);next.push(...no);}
 cells=next;const v=vsum(got);if(v[0])detail.push([l,u,v.toString(),got.length]);vp=plus(vp,v);
}
console.log({ambient:volume(ambient).toString(),cyclic:vc.toString(),extra:vp.toString(),detail,remainder:vsum(cells).toString(),cells:cells.length});

const ee=[];for(let l=0;l<5;l++)for(let u=l+1;u<6;u++)ee.push([l,4+u]);
const trees=[];
function choose(ix,is){if(is.length===9){
 const con=Array.from({length:10},()=>[]);for(const e of is){const [a,b]=ee[e];con[a].push([b,e]);con[b].push([a,e]);}
 const seen=new Set([9]),order=[],queue=[9];
 while(queue.length){const q=queue.shift();for(const [u,e] of con[q])if(!seen.has(u)){seen.add(u);queue.push(u);order.push([q,u,e]);}}
 if(seen.size===10)trees.push(order);
 return;}
 for(let i=ix;i<=ee.length-(9-is.length);i++)choose(i+1,[...is,i]);
}
choose(0,[]);
function dual(J){
 const cross=ee.map(([l,u])=>+((J.includes(l))!==(J.includes(u-4))));
 const seen=new Map();
 for(const order of trees){const z=Array(10).fill(0);for(const [p,q,e] of order)z[q]=z[p]+(p<5?-1:1)*cross[e];
  if(!ee.every(([a,b],i)=>z[a]-z[b]<=cross[i]))continue;
  const value=add(o.slice(0,5).reduce((s,q,i)=>add(s,sc(q,BigInt(z[i]))),c(0)),close.slice(1).reduce((s,q,i)=>add(s,sc(q,-BigInt(z[5+i]))),c(0)));
  const a=less(value,2);seen.set(a.toString(),a);
 }
 return [...seen.values()];
}
let vtrip=[0n,1n];const detailT=[];
for(let j=1;j<6;j++)for(let k=j+1;k<6;k++){
 const J=[0,j,k];if((j===1&&k===2)||(j===1&&k===5)||(j===4&&k===5))continue;
 const P=dual(J), next=[], got=[];
 for(const p of cells){const [yes,no]=diff(p,P);if(yes.length)got.push(yes);next.push(...no);}
 cells=next;const v=vsum(got);vtrip=plus(vtrip,v);detailT.push([J,P.length,v.toString()]);
}
console.log({trees:trees.length,triple:vtrip.toString(),detailT,remainder:vsum(cells).toString(),cells:cells.length});
const gm=(q,d,j)=>[q[0],q[1],q[2],d,j,q[3]];
function primitive(v){const g=v.reduce(gcd,0n);return g?v.map(x=>x/g):v;}
function eliminate(rows,i){
 const pos=rows.filter(r=>r[i]>0n),negv=rows.filter(r=>r[i]<0n),z=rows.filter(r=>r[i]===0n);
 for(const p of pos)for(const n of negv)z.push(add(sc(p,-n[i]),sc(n,p[i])));
 const seen=new Map();
 for(const a of z){const b=primitive(a.filter((_,j)=>i!==j));if(b.slice(0,-1).some(x=>x)||b.at(-1)<0n)seen.set(b.toString(),b);}
 return [...seen.values()];
}
function germPoly(A,b0,k,d){
 const set=[A,b0,k,d];
 const deg=Array.from({length:6},(_,i)=>gm(c(8),set.includes(i)?-1n:0n,0n));
 const O=o.map((q,i)=>gm(q,i===A||i===b0?-1n:0n,i===b0?1n:i===k?-1n:0n));
 const cl=deg.map((q,i)=>add(q,neg(O[i])));
 let s=gm(c(0),0n,0n);
 const sl=O.map((v,i)=>{s=add(s,neg(cl[i]));const ks=s;s=add(s,v);return ks;});
 const rows=[...O,...cl,...sl,gm(c(-7),1n,0n),gm(c(8),-1n,0n),gm(c(0),0n,1n),gm(c(-14),2n,-1n)];
 return eliminate(eliminate(rows,4),3);
}
const test=[];let extraV=[0n,1n];
for(let A=0;A<6;A++)for(let b0=A+1;b0<6;b0++)for(let k=b0+1;k<6;k++)for(let d=k+1;d<6;d++){
 const pol=germPoly(A,b0,k,d), v=vsum(cells.map(p=>intersect(p,pol)));test.push([[A,b0,k,d].join(""),pol.length,v.toString(),volume(intersect(ambient,pol)).toString()]);extraV=plus(extraV,v);
}
console.log({test,extraV:extraV.toString()});
const allT=[];for(let j=1;j<6;j++)for(let k=j+1;k<6;k++)allT.push(dual([0,j,k]));
let stat=[];
for(const N of [5,7,9,10,11,13,14,15,16,24,32]){
 let yes=0,amb=0;
 const target=Math.floor(N/4), req=Math.ceil(N-target/2);
 for(let x=0;x<=N;x++)for(let z=0;z<=N;z++)for(let w=0;w<=N;w++){
 const O=[N,x,2*N-x-z-w,z,w,0];if(O.some(q=>q<0||q>N))continue;
 const s=[];let tmp=0;for(let i=0;i<6;i++){tmp-=N-O[i];s.push(tmp);tmp+=O[i];}
 if(s.some(q=>q<0))continue;amb++;
 let hit=false;
 for(let l=0;l<6;l++)for(let u=l+1;u<6;u++)if(O[l]>=req&&N-O[u]>=req&&s.slice(l+1,u).every(q=>q>=req))hit=true;
 // dual(P) stores 2−obj at unit-D=8, so its constant must be rescaled.
 const point=[8n*BigInt(x),8n*BigInt(z),8n*BigInt(w),BigInt(N)];
 if(hit||allT.some(P=>P.every(q=>dot(q,point)>=2n*BigInt(N)-8n*BigInt(target))))yes++;
 }
 stat.push([N,amb,yes]);
}
console.log({singleCounts:stat});
if(vsum(cells).toString()!=="202,1"||extraV.toString()!=="0,1"||test.length!==15||test.some(v=>v[2]!=="0,1"||v[3]==="0,1"))throw Error("pencil geometry mismatch");
const expected=[[5,111,49],[7,260,65],[9,505,226],[10,671,272],[11,870,290],[13,1379,402],[14,1695,400],[15,2056,466],[16,2465,954],[24,7825,2560],[32,17985,5350]];
if(JSON.stringify(stat)!==JSON.stringify(expected))throw Error("finite count mismatch");
