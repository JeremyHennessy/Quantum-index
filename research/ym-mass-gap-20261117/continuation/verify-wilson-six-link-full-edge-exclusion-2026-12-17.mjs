const V=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
const edge=(a,b)=>[a,b].sort().join('-'), cyc=q=>new Set(q.map((x,i)=>edge(x,q[(i+1)%q.length]))), key=s=>[...s].sort().join("|"), xor=(a,b)=>new Set([...a,...b].filter(z=>a.has(z)!==b.has(z)));
const map=new Map();function go(p){if(p.length===6){if([1,2,4].includes(p.at(-1)^p[0])){const u=V.map((_,i)=>i).filter(i=>!p.includes(i));if([1,2,4].includes(u[0]^u[1]))map.set(u.join(','),[u,cyc(p),p]);}return;}for(const f of [1,2,4]){const j=p.at(-1)^f;if(!p.includes(j))go([...p,j]);}}
V.forEach((_,i)=>go([i]));const fs=[];for(const [i,r] of [1,2,4].entries())for(const o of [0,r]){const [u,v]=[1,2,4].filter(a=>a!==r);fs.push([i,o/r,cyc([o,o^u,o^u^v,o^v]),[o,o^u,o^u^v,o^v]]);}
const check=(x,m)=>{if(!x)throw Error(m);};
const Q=[];for(let k=0;k<4;k++)for(const s of [1,-1])Q.push([0,0,0,0].map((_,i)=>i===k?s:0));
for(let i=0;i<16;i++)Q.push([0,1,2,3].map(j=>(i>>j&1)?-.5:.5));
const dot=([a,b,c,d],[p,q,r,s])=>[a*p-b*q-c*r-d*s,a*q+b*p+c*s-d*r,a*r-b*s+c*p+d*q,a*s+b*r-c*q+d*p];
const look=x=>Q.findIndex(y=>x.every((a,i)=>a===y[i]));
const T=Q.map(x=>Q.map(y=>look(dot(x,y)))),I=Q.map(([a,b,c,d])=>look([a,-b,-c,-d]));
const traces=Q.map(x=>2*x[0]), ee=(a,b)=>[a,b].sort().join("-");
const edges=p=>p.map((u,i)=>{const v=p[(i+1)%p.length];return [ee(u,v),u<v?1:-1,u,v]});
function sum(L,copy){
 const graph=[...new Map(L.flatMap(edges).map(x=>[x[0],x])).values()];
 const root=Array.from({length:8},(_,i)=>i),f=i=>root[i]===i?i:(root[i]=f(root[i]));
 const tree=new Set();for(const [key,,a,b] of graph){if(key!==copy&&f(a)!==f(b)){tree.add(key);root[f(a)]=f(b);}}
 const variable=graph.map(x=>x[0]).filter(x=>!tree.has(x));if(copy)variable.push(copy+"x");
 const words=L.map((cyc,i)=>edges(cyc).filter(x=>!tree.has(x[0])).map(([name,sign])=>[variable.indexOf(name===copy&&i>=2?name+"x":name),sign]));
 check(words.flat().every(([i])=>i>=0),"indices");const values=Array(variable.length).fill(0);
 let acc=0;
 for(;;){
  let v=1;
  for(const w of words){let q=0;for(const [i,s] of w)q=T[q][s===1?values[i]:I[values[i]]];v*=traces[q];if(!v)break;}
  acc+=v;
  let i=0;for(;i<values.length;i++){if(++values[i]<24)break;values[i]=0;}if(i===values.length)break;
 }
 return [acc,4*24**variable.length];
}

let diagcount=0,witness=0;
const different={},same={};
const val=x=>x[0]/x[1];
for(const [u,A,pa] of map.values())for(const [v,B,pb] of map.values()){
 if(key(A)>=key(B))continue;
 const a=u[0]^u[1],b=v[0]^v[1];
 if(!(a===1&&b===1||a===1&&b===2||a===2&&b===1))continue;
 const target=key(xor(A,B));let h=[];
 for(let i=0;i<fs.length;i++)for(let j=i+1;j<fs.length;j++)if(key(xor(fs[i][2],fs[j][2]))===target)h.push([fs[i],fs[j]]);
 assert2(h.length<=1);
 for(const [F,G] of h){
  const P=F[2],R=G[2],copy=[...P].find(e=>R.has(e)&&A.has(e)&&B.has(e))??null;
  const sizes=[xor(A,P).size,xor(A,R).size];
  const rates=[];
  for(const [i,x,y] of [[0,F[3],G[3]],[1,G[3],F[3]]]){
    const raw=val(sum([pa,x,pb,y],null)), base=copy?val(sum([pa,x,pb,y],copy)):raw;
    const ds=9-1.5*sizes[i],dt=ds-4;
    const value=(ds?base/ds:0)+(copy&&dt?(raw-base)/dt:0);
    assert2(Math.abs(raw-1/16)<1e-14&&Math.abs(raw-base)<1e-14);
    rates.push(value);
  }
  const s=(u[0]&4)===(v[0]&4),key2=JSON.stringify([sizes.sort(),s]);
  const table=a===b?same:different;
  table[key2]??=[];table[key2].push(rates[0]+rates[1]);
  witness++;
 }
}
function assert2(ok){if(!ok)throw Error("Haar parity");}
for(const m of [same,different])for(const k of Object.keys(m))m[k]=[m[k].length,m[k][0],m[k].every(x=>x===m[k][0])];

const edge3=(a,b)=>[a.join(","),b.join(",")].sort().join("|");
const cyc3=p=>new Set(p.map((x,i)=>edge3(x,p[(i+1)%p.length])));
const chair=[7,3,1,0,2,6].map(i=>V[i]);
const rectangle=[[0,0,0],[1,0,0],[2,0,0],[2,1,0],[1,1,0],[0,1,0]];
function contact(loop){
 const s=cyc3(loop), counts=[0,0,0,0];
 for(let x=-1;x<=3;x++)for(let y=-1;y<=2;y++)for(let z=-1;z<=2;z++)
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const a=[x,y,z],u=[...a],v=[...a],w=[...a];u[i]++;v[j]++;w[i]++;w[j]++;
  const face=cyc3([a,u,w,v]),common=[...face].filter(e=>s.has(e));
  if(!common.length)continue;
  assert2(common.length<=3&&new Set(common.flatMap(e=>e.split("|"))).size===common.length+1);
  counts[common.length]++;
 }
 return counts.slice(1);
}
const cA=contact(chair),cB=contact(rectangle);
assert2(cA.join()==="14,2,2"&&cB.join()==="18,0,2");
const c=1/96,w=1/12,B=27/448;
function roots(A) {
 const m=A.map(x=>[...x]);
 for(let r=0;r<80;r++){
  let p=0,q=1;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(Math.abs(m[i][j])>Math.abs(m[p][q]))[p,q]=[i,j];
  if(Math.abs(m[p][q])<1e-16)break;
  const phi=.5*Math.atan2(2*m[p][q],m[q][q]-m[p][p]),c=Math.cos(phi),s=Math.sin(phi);
  const P=m[p][p],Q=m[q][q],R=m[p][q];
  for(let k=0;k<3;k++)if(k!==p&&k!==q){
   const x=m[p][k],y=m[q][k];m[p][k]=m[k][p]=c*x-s*y;m[q][k]=m[k][q]=s*x+c*y;
  }
  m[p][p]=c*c*P+s*s*Q-2*c*s*R;m[q][q]=s*s*P+c*c*Q+2*c*s*R;m[p][q]=m[q][p]=0;
 }
 return m.map((r,i)=>r[i]).sort((a,b)=>a-b);
}
let phases=0,min=Infinity;
for(let i=1;i<1024;i++){
 const t=i*Math.PI/1024, x=Math.cos(t/2),v=2*Math.sqrt(2)*c*x, g=B+c*(1+Math.cos(t));
 const rs=roots([[0,v,0],[v,g,w],[0,w,B]]);
 assert2(Math.abs(rs[0]*rs[1]*rs[2]+v*v*B)<1e-12);
 const all=[...rs,0].sort((a,b)=>a-b);
 const y=Math.min(...all.slice(1).map((u,i)=>u-all[i]))/(x*x);
 min=Math.min(min,y);assert2(y>0);phases++;
}
console.log(JSON.stringify({same,different,witness,chair:cA,rectangle:cB,phases,minGapOverCosSquared:min}));

