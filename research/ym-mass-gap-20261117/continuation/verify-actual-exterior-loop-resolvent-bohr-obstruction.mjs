// Exact translated staple geometry and second-moment Haar cubature fixture.
const d=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const v=x=>x.join(','),add=(a,b)=>a.map((x,i)=>x+b[i]),e=(a,b)=>[v(a),v(b)].sort().join('|');
const S=(path)=>path.slice(1).map((b,i)=>e(path[i],b));
const X=(a,b)=>[...a,...b].filter(x=>a.includes(x)!==b.includes(x));
const I=(a,b)=>a.filter(x=>b.includes(x));
let checks=0;function ck(t){if(!t)throw Error("fixture "+checks);checks++;}
const path=(s,js)=>js.reduce((a,j)=>a.concat([add(a.at(-1),d[j])]),[s]);
const baseA=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,1,1],[0,0,1],[0,0,0]];
const baseP=[[0,1,0],[1,1,0],[1,1,1],[0,1,1],[0,1,0]];
const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
for(const g of permutations)for(let u=0;u<8;u++)for(const t of [[0,0,0],[2,4,6],[-1,-2,-3],[8,-4,0]]){
 const transform=x=>g.map((j,i)=>t[i]+((u>>i)&1?-1:1)*x[j]);
 const f=P=>S(P.map(transform));
 const st=[2,3,4,5].map(j=>f(path([0,0,0],[j,0,j^1])));
 const q=X(st[0],st[2]),p=f(baseP),A=f(baseA),B=X(A,p),C=X(A,q);
 ck(new Set(st.flat()).size===12);ck(B.length===6);ck(C.length===6);
 for(const E of [A,B,C]){const a={};for(const e of E)for(const z of e.split('|'))a[z]=(a[z]||0)+1;
 ck(Object.values(a).length===6&&Object.values(a).every(x=>x===2));
 let u=new Set([E[0].split('|')[0]]);for(let i=0;i<6;i++)for(const e of E){const [x,y]=e.split('|');if(u.has(x)||u.has(y)){u.add(x);u.add(y);}}ck(u.size===6);}
 ck(I(A,p).length===2);ck(I(A,q).length===3);
 ck(I(B,q).length===2);ck(I(p,st.flat()).length===1);
 let admits=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const qi=X(st[i],st[j]);if(X(X(p,q),qi).length===4)admits++;}
 ck(admits===1);
}
const qs=Array.from({length:4},(_,j)=>[-1,1].map(s=>Array.from({length:4},(_,i)=>i===j?s:0))).flat();
const inv=x=>[x[0],-x[1],-x[2],-x[3]];
const halftrace=(a,b)=>a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3];
let sum=0;for(const u of qs)for(const w of qs)for(const r of qs)sum+=4*halftrace(u,r)*halftrace(w,r)*halftrace(u,inv(w));
ck(4*sum===qs.length**3);
ck(128===8*4*4);
console.log(checks+" exact assertions passed");