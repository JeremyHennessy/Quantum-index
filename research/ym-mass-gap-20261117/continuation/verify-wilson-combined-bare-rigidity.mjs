// Exact local incidence, Q8 contractions and profile checks.
const L=6, d=[[1,0,0],[0,1,0],[0,0,1]];
const add=(a,b)=>a.map((x,i)=>x+b[i]), k=a=>a.map(x=>(x+L)%L).join(",");
const edge=(a,b)=>[k(a),k(b)].sort().join(":");
const path=w=>w.slice(1).map((p,i)=>edge(w[i],p));
const faces=[],linkFaces=new Map();
for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const a=[x,y,z],b=add(a,d[i]),c=add(a,d[j]),p=path([a,b,add(b,d[j]),c,a]), ix=faces.length;
 faces.push({p,id:3-i-j});for(const e of p){if(!linkFaces.has(e))linkFaces.set(e,[]);linkFaces.get(e).push(ix);}
}
let n=0;const q=[0],seen=new Set(q);
for(let v=0;v<q.length;v++)for(const e of faces[q[v]].p)for(const w of linkFaces.get(e)){
 if(faces[q[v]].id!==faces[w].id&&!seen.has(w)){q.push(w);seen.add(w);}n++;
}
if(seen.size!==faces.length)throw Error("perpendicular face graph");
const edges=[...linkFaces.keys()],unseen=new Set(edges),ql=[edges[0]];unseen.delete(edges[0]);
for(let v=0;v<ql.length;v++)for(const w of linkFaces.get(ql[v]))for(const e of faces[w].p){if(unseen.delete(e))ql.push(e);n++;}
if(unseen.size)throw Error("edge graph");
for(let i=0;i<faces.length;i++)for(let j=i+1;j<faces.length;j++){
 const a=faces[i].p,b=faces[j].p;if(a.filter(x=>b.includes(x)).length>1)throw Error("nonaliasing");n++;
}
const r=y=>path([[0,y,0],[0,y,1],[0,y,2],[1,y,2],[1,y,1],[1,y,0]]);
const square=path([[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,0]]);
const old=[...r(0),...r(1),square[0],square[2]],next=[...r(0),...r(1),square[1],square[3]];
if(old.length!==12 || next.length!==12 || new Set(old).size!==12 || new Set(next).size!==12
||old.filter(e=>!next.includes(e)).length!==2||next.filter(e=>!old.includes(e)).length!==2)throw Error("opposite swap");
const G=[1,2,3,4,-1,-2,-3,-4],tab=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]];
const m=(x,y)=>Math.sign(x)*Math.sign(y)*tab[Math.abs(x)-1][Math.abs(y)-1];
const iv=x=>Math.abs(x)===1?x:-x, tr=x=>Math.abs(x)===1?2*x:0;
for(const A of G)for(const B of G)for(const C of G)for(const D of G){
 let sum=0;for(const U of G)for(const V of G){
  sum+=tr(m(U,A))*tr(m(V,B))*tr(m(m(m(U,C),iv(V)),D));n++;
 }
 if(4*sum!==G.length**2*tr(m(m(m(B,D),iv(A)),C)))throw Error("opposite coefficient");
}
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let e=-3;e<=3;e++){
 const t=Math.max(Math.abs(a+b-c-e),Math.abs(a+e-b-c),Math.abs(a+c-b-e));
 if(Math.max(a,b,c,e)-Math.min(a,b,c,e)>t)throw Error("profile bound");n++;
}
console.log(n+" exact incidence, quaternion and profile checks");
