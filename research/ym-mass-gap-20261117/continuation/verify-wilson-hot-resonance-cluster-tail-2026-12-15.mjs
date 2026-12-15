// Node: geometry, wrapped witnesses, annulus inequality and product-Gauss bound.
import assert from "node:assert/strict";
let n=0; const ck=(b)=>{n++;assert.ok(b)};
for (const L of [8,12,16]) {
 const wrap=x=>(x+L)%L, key=x=>x.map(wrap).join(":"), shift=(x,a,s=1)=>x.map((v,i)=>v+(i===a?s:0)), dist=(x,y)=>Math.max(...x.map((v,i)=>Math.min(wrap(v-y[i]),wrap(y[i]-v))));
 const edge=(x,a)=>key(x)+"/"+a;
 const face=(x,a,b)=>[edge(x,a),edge(shift(x,a),b),edge(shift(x,b),a),edge(x,b)];
 const data=[];
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(const [a,b] of [[0,1],[0,2],[1,2]]) {
  const o=[x,y,z], d=3-a-b, P=face(o,a,b), Q=face(o,a,d), R=face(shift(o,d,-1),a,d), common=edge(o,a);
  const inter=(a,b)=>a.filter(v=>b.includes(v));
  ck(inter(P,Q).join()===common&&inter(P,R).join()===common&&inter(Q,R).join()===common);
  const es=[...new Set([...P,...Q,...R])];
  const coords=s=>s.split(":").map(Number), pts=e=>{const [s,i]=e.split("/");const c=coords(s);return [c,shift(c,Number(i)).map(wrap)]};
  ck(es.every(e=>pts(e).every(v=>dist(o,v)<=1)));
  const ends=[]; for(const e of [Q[2],R[0]])ends.push(...pts(e).map(key));ck(new Set(ends).size===4);
  data.push({o,P,all:es});
 }
 const edgeCount=new Map();for(const P of data)for(const e of P.P)edgeCount.set(e,(edgeCount.get(e)||0)+1);ck([...edgeCount.values()].every(x=>x===4));
 let pending=[];
 for(const p of data)if(pending.every(q=>dist(p.o,q.o)>=3))pending.push(p);
 ck(pending.length>=Math.ceil(data.length/375));
 const seen=new Set();for(const p of pending)for(const e of p.all){ck(!seen.has(e));seen.add(e)}
}
for(let r=0;r<=40;r++)for(let v=0;v<=20;v++)for (const h of [.0001,.01,.25,1]){
 const c=r/3,b=v/4,H=Math.max(0,(c+h)**2-b*b),low=Math.max(0,(Math.max(0,c-h))**2-b*b);
 ck(H-low<=4*h*(c+h)+1e-11);
}
for(let j=0;j<301;j++){const c=j/7;ck(1+Math.sqrt(3)*c<=8*Math.exp(c*c/16));}
for(const q of [-1,-.99,-.4,0,.4,.99,1]){const rate=.25*Math.abs(q);ck(1-rate**2>=15/16);}
console.log("PASS "+n+" finite checks");
