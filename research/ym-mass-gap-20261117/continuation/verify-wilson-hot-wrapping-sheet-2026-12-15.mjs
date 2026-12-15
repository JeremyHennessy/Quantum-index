// Run with node on the research branch. This checks sheet geometry and the
// reduced nonlinear comparison, not Gauss reduction or a physical spectrum.
import assert from "node:assert/strict";
let checks=0;
function check(b,m){checks++;assert.ok(b,m);}
function run(L) {
  const m=L*L, wrap=(x)=>(x+L)%L, ix=(x,y)=>wrap(x)+L*wrap(y);
  const face=(x,y,z,a,b)=>{
    const c=[x,y,z], id=(p,d)=>[...p.map(wrap),d].join(":");
    const e=c.slice(),f=c.slice();e[a]++;f[b]++;
    return [[id(c,a),1],[id(e,b),1],[id(f,a),-1],[id(c,b),-1]];
  };
  const target=Array.from({length:m},(_,p)=>face(p%L,p/L|0,0,0,1));
  const prot=new Map(), columns=new Map(), potential=(x,y)=>wrap(x)*wrap(y);
  for (let y=0;y<L;y++) for (let x=0;x<L;x++) for(const d of [0,1]) {
    const k=[x,y,0,d].join(":");
    prot.set(k,(d+1)*100*L*L+potential(x+(d===0),y+(d===1))-potential(x,y));
    columns.set(k,[]);
    const witness=face(x,y,0,d,2);
    check(witness.filter(([q])=>q.split(":")[2]==="0"&&q.split(":")[3]!=="2").length===1 && witness[0][0]===k);
  }
  target.forEach((p,i)=>{
    let masks=[];
    for(let s=0;s<16;s++) if(p.reduce((a,[k],j)=>a+prot.get(k)*((s>>j)&1?1:-1),0)===0)masks.push(s);
    check(masks.join(",")==="3,12");
    for(const [k,sign] of p) columns.get(k).push([i,sign]);
  });
  const adj=Array.from({length:m},()=>[]);
  for (const e of columns.values()) {
    check(e.length===2 && e[0][1]===-e[1][1]);
    const [a,b]=e.map(([i])=>i);adj[a].push(b);adj[b].push(a);
  }
  // A rooted spanning tree of distinct physical edge columns supplies a
  // unit incidence minor when the root row is dropped.
  const bfs=[0], seen=new Set(bfs),parent=new Map();
  for(let i=0;i<bfs.length;i++) for(const q of adj[bfs[i]]) if(!seen.has(q)){seen.add(q);parent.set(q,bfs[i]);bfs.push(q);}
  check(bfs.length===m&&parent.size===m-1);
  for(let i=1;i<m;i++)check(bfs.indexOf(parent.get(bfs[i]))<i);
  for(let p=0;p<m;p++) {
    const x=p%L,y=p/L|0;
    check(new Set(adj[p]).size===4 && [ix(x+1,y),ix(x-1,y),ix(x,y+1),ix(x,y-1)].every(q=>adj[p].includes(q)));
  }
  // Check a private off-sheet witness for every excluded plaquette.
  for(let z=0;z<L;z++) for(let y=0;y<L;y++) for(let x=0;x<L;x++) for(const [a,b] of [[0,1],[0,2],[1,2]]) {
    if(!z&&b===1)continue;
    const p=face(x,y,z,a,b), off=p.find(([k])=>!prot.has(k)&&Number(k.split(":")[3])!==2);
    const [i,j,k,d]=off[0].split(":").map(Number);
    const D=b===2?1-d:2;
    const start=[i,j,k];if(D===2&&wrap(k+1)===0)start[2]--;
    const W=face(...start,Math.min(d,D),Math.max(d,D));
    check(W.every(([q])=>!prot.has(q)) && W.filter(([q])=>p.some(([r])=>r===q)).map(([q])=>q).join()===off[0]);
  }
  const u=Array.from({length:m},(_,p)=>Math.cos(2*Math.PI*(p%L)/L)), mu=4*Math.sin(Math.PI/L)**2;
  const lap=(v)=>v.map((s,i)=>4*s-adj[i].reduce((a,j)=>a+v[j],0));
  check(Math.abs(u.reduce((a,b)=>a+b,0))<1e-10);
  const Lu=lap(u);u.forEach((v,i)=>check(Math.abs(Lu[i]-mu*v)<1e-12));
  // For a=1/2, signed-source target sum is sum cos(phi). Over one
  // linear period use the full vector nonlinear equation and
  // check the predicted positive twice-frequency coefficient.
  const omega=Math.sqrt(2*mu), delta=0.005, M=512, dt=2*Math.PI/(M*omega);
  const add=(a,b,s)=>a.map((v,i)=>v+s*b[i]), D=(w)=>[...w.slice(m),...lap(w.slice(0,m).map(Math.sin)).map(a=>-2*a)];
  let w=[...new Array(m).fill(0),...u.map(v=>delta*omega*v)], c=0, error=0;
  for(let j=0;j<M;j++) {
    c+=(w.slice(0,m).reduce((a,v)=>a+Math.cos(v)-1,0))*Math.cos(4*Math.PI*j/M)/M;
    for(let i=0;i<m;i++)error=Math.max(error,Math.abs(w[i]-delta*u[i]*Math.sin(2*Math.PI*j/M)));
    const a=D(w), b=D(add(w,a,dt/2)), d=D(add(w,b,dt/2)), e=D(add(w,d,dt));
    w=w.map((v,i)=>v+dt/6*(a[i]+2*b[i]+2*d[i]+e[i]));
  }
  const targetC=delta**2*u.reduce((a,b)=>a+b*b,0)/8;
  check(Math.abs(c/targetC-1)<0.002);check(error<2e-6);
  console.log(JSON.stringify({L,faces:m,rank:m-1,mu,slowOmega:omega,twiceFrequencyCoefficient:c,relativeCoefficientError:Math.abs(c/targetC-1)}));
}
for(const L of [8,12,16])run(L);
console.log("PASS "+checks+" checks");
