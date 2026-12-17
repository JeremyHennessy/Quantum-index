// Exact cross-check for Paper II B.2 diagonal/tree strictness; node <this file>.
const ok=(x)=>{if(!x)throw Error("assertion "+checks);checks++};let checks=0;
const edges0=[[0,6],[1,6],[2,6]];
let ts=[edges0];
for(let l=3;l<6;l++)ts=ts.flatMap(es=>es.map(([a,b],j)=>[...es.filter((_,i)=>i!==j),[a,7+l],[b,7+l],[l,7+l]]));
ok(ts.length===105);
function path(es,a,b){function go(x,seen){if(x===b)return 0;for(let j=0;j<es.length;j++){const [u,v]=es[j];const y=u===x?v:v===x?u:-1;if(y<0||y===seen)continue;const d=go(y,x);if(d>=0)return d+(1<<j)}return -1}return go(a,-1);}
const pairs=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]]; // 0=X 1=Y 2=b 3=c
for(const es of ts){
 const w=pairs.map(ps=>ps.map(([u,v])=>path(es,u,v)));
 const agree=(p,q,mask)=> ((p[0]>>mask&1)+(p[1]>>mask&1))===((q[0]>>mask&1)+(q[1]>>mask&1));
 const hits=[[0,1,2],[0,2,1],[1,2,0]].filter(([i,j])=>es.every((_,k)=>agree(w[i],w[j],k)));
 ok(hits.length===1);const [i,j,k]=hits[0];
 const dist=r=>es.reduce((s,_,z)=>s+(w[r][0]>>z&1)+(w[r][1]>>z&1),0);
 ok(dist(i)===dist(j)&&dist(i)>dist(k));ok(pairs[i][0][1]!==pairs[j][0][1]);
}
function perms(a){return a.length?a.flatMap(i=>perms(a.filter(j=>j!==i)).map(p=>[i,...p])):[[]]}
for(const seq of perms([0,1,2,3])){
 const top=ps=>ps.map(([i,j])=>seq.indexOf(i)<seq.indexOf(j)?i:j).sort().join();
 const hits=[[0,1],[0,2],[1,2]].filter(([i,j])=>top(pairs[i])===top(pairs[j]));
 ok(hits.length===1);ok(hits[0].every(i=>pairs[i][0][0]===0));
}
function weight(d){let m=new Map([[0,1]]);for(const x of d){const r=new Map;for(const [w,k] of m)for(let j=-x;j<=x;j+=2)r.set(w+j,(r.get(w+j)||0)+k);m=r;}return (m.get(0)||0)-(m.get(2)||0);}
for(let q=1;q<=10;q++)for(const offset of [0,3,7])for(let d=0;d<=q;d++)for(const other of [0,q-d]){
 const n=8*q+offset, a=n+2*(other+d),b=n+2*other, m=n-q;
 let count=0; for(let i=0;i<=q;i++)for(let j=0;j<=q;j++)count+=Math.max(0,i+j-Math.max(d,Math.abs(i-j))+1);
 ok(count===weight([q,q,q,q,a,b]));ok(count>=(q+1)*(q+2)*(q+3)/6);ok(2*m>n);ok(a+b>=4*q);
 if(d===q)ok(count===(q+1)*(q+2)*(q+3)/6);
 if(d===0)ok(count===(q+1)*(2*q*q+4*q+3)/3);
}
console.log(checks+" exact assertions (105 trees, 24 orders, 390 residual dimensions)");
