import assert from "node:assert/strict";
const edge=(a,b)=>a<b?a+';'+b:b+';'+a, point=(x,y,z)=>[x,y,z].join(','), sym=(a,b)=>new Set([...a,...b].filter(e=>a.has(e)!==b.has(e))), ints=(a,b)=>[...a].filter(e=>b.has(e)), key=s=>[...s].sort().join('/');
const sets=p=>new Set(p.map((a,i)=>edge(a,p[(i+1)%p.length])));
const pt=(a)=>point(...a);
const square=(x,i,j)=>{const a=x.slice(),b=x.slice(),c=x.slice();a[i]++;b[i]++;b[j]++;c[j]++;return sets([pt(x),pt(a),pt(b),pt(c)])};
const rect=(x,i,j)=>{const a=x.slice(),b=x.slice(),c=x.slice(),d=x.slice(),e=x.slice();a[i]++;b[i]+=2;c[i]+=2;c[j]++;d[i]++;d[j]++;e[j]++;return sets([pt(x),pt(a),pt(b),pt(c),pt(d),pt(e)])};
const A=rect([0,0,0],0,1), ps=[],rs=[];
for(let x=-2;x<=3;x++)for(let y=-2;y<=3;y++)for(let z=-2;z<=3;z++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){if(i<j)ps.push({x:[x,y,z],i,j,s:square([x,y,z],i,j)});rs.push({x:[x,y,z],i,j,s:rect([x,y,z],i,j)});}

const crates=[];
for(let x=-2;x<=3;x++)for(let y=-2;y<=3;y++)for(let z=-2;z<=3;z++){
const cube=Array.from({length:8},(_,i)=>[x+(i&1),y+((i>>1)&1),z+((i>>2)&1)]); const ss=new Map();
for(let start=0;start<8;start++){
 const go=(q)=>{if(q.length===6){if([1,2,4].includes(q.at(-1)^start)){const ed=sets(q.map(i=>pt(cube[i])));const omit=[0,1,2,3,4,5,6,7].filter(i=>!q.includes(i));ss.set(key(ed),{x:[x,y,z],i:omit[0],j:omit[1],s:ed,k:omit[0]^omit[1]});}return}for(let i=start+1;i<8;i++)if(!q.includes(i)&&[1,2,4].includes(i^q.at(-1)))go([...q,i]);};go([start]);
}crates.push(...ss.values());
}
const inspect=(z)=>{const g=new Map();for(const e of z){const [a,b]=e.split(';');if(!g.has(a))g.set(a,[]);if(!g.has(b))g.set(b,[]);g.get(a).push(b);g.get(b).push(a)};const seen=new Set();function dfs(v){if(seen.has(v))return;seen.add(v);for(const y of g.get(v))dfs(y)};dfs(g.keys().next().value);return [g,seen.size===g.size]};
const ok=x=>{if(!x)throw Error('witness geometry')};
const look=new Map(crates.concat(rs).map(m=>[key(m.s),m])), result=[];
for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){
 const p=ps[i],q=ps[j];const B=look.get(key(sym(sym(A,p.s),q.s)));if(!B||key(B.s)===key(A))continue;
 const m=[p,q].map((r,it)=>{const s=it===0?q:p;const mid=sym(A,r.s), I=ints(A,r.s), J=ints(B.s,s.s);
ok(ints(new Set(I),new Set(J)).length===0);
const [graph,con]=inspect(mid);
if(mid.size!==10){
 ok(con&&[...graph.values()].every(a=>a.length===2));
 for(const h of [I,J]){const [g,con]=inspect(h);ok(con&&[...g.values()].filter(a=>a.length===1).length===2);}
}else{
 const E=ints(p.s,q.s);ok(E.length===1&&I.length===0&&J.length===0);
 const [u,v]=E[0].split(';');ok(con&&graph.get(u).length===4&&graph.get(v).length===4&&[...graph].filter(([x])=>x!==u&&x!==v).every(([,xs])=>xs.length===2));
 const P=sym(p.s,new Set(E)), Q=sym(q.s,new Set(E));const R=ints(A,P).length===3?sym(A,P):sym(A,Q);
 ok(R.size===3&&ints(P,Q).length===0&&ints(P,R).length===0&&ints(Q,R).length===0);
 const route=(h)=>{const [g,c]=inspect(h);return c&&g.get(u).length===1&&g.get(v).length===1;};
 ok(route(P)&&route(Q)&&route(R)&&key(B.s)===key(new Set([...(ints(A,P).length===3?Q:P),...R])));
}
return {len:mid.size,common4:ints(new Set(I),new Set(J)).length};});
 result.push({B:B.x.join(',')+':'+B.i+','+B.j,type:B.k,p:p.x.join(',')+':'+p.i+''+p.j,q:q.x.join(',')+':'+q.i+''+q.j,m});
}

const cube=result.filter(x=>[1,2,4,7].includes(x.type)), rectangles=result.filter(x=>x.type===undefined);
assert.equal(rectangles.length,6);assert.equal(cube.length,16);
assert.ok(rectangles.every(x=>x.m.map(y=>y.len).sort((a,b)=>a-b).join(",")==="4,8"));
assert.ok(cube.every(x=>x.m.map(y=>y.len).sort((a,b)=>a-b).join(",")==="4,8" || x.m.map(y=>y.len).sort((a,b)=>a-b).join(",")==="4,10"));
const retained=cube.filter(x=>x.m.some(y=>y.len===10));
assert.equal(retained.length,4);
assert.ok(retained.every(x=>x.type===2));
assert.equal(new Set(retained.map(x=>x.B.split(":")[1])).size,4);
assert.ok(retained.every(x=>x.B.startsWith("0,0,")||x.B.startsWith("1,0,")));
assert.equal(new Set(result.map(x=>x.B)).size,22);
const off=(l)=>1/16*(1/3+1/(9-1.5*l));
assert.equal(off(8),0);assert.ok(Math.abs(off(10)-1/96)<1e-17);

let ncheck=0;
const near=(a,b,tol=1e-11)=>{assert.ok(Math.abs(a-b)<tol,JSON.stringify({a,b}));ncheck++;};
const scale=1/96, sgn=n=>n===0?-1:1;
const run=(k)=>{
 const slots=[];
 for(const w of retained){
  const [x,pair]=w.B.split(":"),[cx,cy,cz]=x.split(",").map(Number),[a,b]=pair.split(",").map(Number);
  const si=sgn(a&1), sn=sgn((a>>2)&1), phase=(cx-.5)*k[0]+(cz+.5)*k[2];
  assert.equal(a^b,2);
  near(phase,(si*k[0]+sn*k[2])/2);
  slots.push([si,sn,Math.cos(phase),Math.sin(phase)]);
 }
 const e=slots.reduce((u,x)=>u+x[2],0)/4;
 near(e,Math.cos(k[0]/2)*Math.cos(k[2]/2));
 const oddNorm=slots.reduce((u,x)=>u+x[3]**2,0);
 near(oddNorm,4*((Math.sin(k[0]/2)*Math.cos(k[2]/2))**2+(Math.cos(k[0]/2)*Math.sin(k[2]/2))**2));
 for(const [si,sn,re,im] of slots){
   const opp=slots.find(x=>x[0]===-si&&x[1]===-sn);
   near(re,opp[2]);near(im,-opp[3]);
 }
 const A=k.map((_,j)=>k.filter((_,i)=>i!==j).map(v=>Math.cos(v/2)).reduce((x,y)=>x*y,1));
 const odd=k.map((_,j)=>k.filter((_,i)=>i!==j)).map(([a,b])=>(Math.sin(a/2)*Math.cos(b/2))**2+(Math.cos(a/2)*Math.sin(b/2))**2);
 const gram=A.map((a,i)=>A.map((b,j)=>a*b*(Number(i===j)-1/3)+(i===j?odd[i]:0)));
 const det=gram[0][0]*(gram[1][1]*gram[2][2]-gram[1][2]**2)
  -gram[0][1]*(gram[0][1]*gram[2][2]-gram[1][2]*gram[0][2])
  +gram[0][2]*(gram[0][1]*gram[1][2]-gram[1][1]*gram[0][2]);
 const plus=A.map((a,j)=>a*a+odd[j]);
 near(det,plus[0]*plus[1]*plus[2]-(A[0]**2*plus[1]*plus[2]+A[1]**2*plus[0]*plus[2]+A[2]**2*plus[0]*plus[1])/3);
 const tr=gram[0][0]+gram[1][1]+gram[2][2],minor=gram[0][0]*gram[1][1]-gram[0][1]**2+gram[0][0]*gram[2][2]-gram[0][2]**2+gram[1][1]*gram[2][2]-gram[1][2]**2;
 if(det>1e-13)return 3;
 if(minor>1e-13)return 2;
 if(tr>1e-13)return 1;
 return 0;
};
assert.equal(run([0,0,0]),2);
assert.equal(run([Math.PI,0,0]),3);
assert.equal(run([Math.PI,Math.PI,0]),2);
assert.equal(run([Math.PI,Math.PI,Math.PI]),0);
assert.equal(run([.3,0,0]),3);
assert.equal(run([.3,.4,.1]),3);
for(let i=0;i<13;i++)for(let j=0;j<11;j++)for(let l=0;l<9;l++)run([Math.PI*i/12,Math.PI*j/10,Math.PI*l/8]);
console.log(ncheck+" Bloch phase, parity and singular-value assertions plus six exact rank controls");
