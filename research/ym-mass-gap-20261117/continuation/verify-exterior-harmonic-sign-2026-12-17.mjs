// Independent Schur, full precision and native-grid checks.
let count=0;
function ok(x,m){if(!x)throw Error(m);count++}
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const A=[[1,0,0,0,1],[0,2,0,0,1],[0,0,1,0,1],[0,0,0,2,1],[1,1,1,1,10]];
const l=[-1,4,0,0,0],r=[0,0,-1,4,0]; const dot=(x,y)=>x.reduce((t,u,i)=>add(t,mul(u,y[i])),Q(0));
function solve(x,y,d=10){
 let m=A.map((row,i)=>[...row.map((v,j)=>add(Q(i===4&&j===4?d:v),i===j?x:Q(0))),y[i]]);
 for(let k=0;k<5;k++){
  const dk=m[k][k]; m[k]=m[k].map(v=>div(v,dk));
  for(let i=0;i<5;i++)if(i!==k){const c=m[i][k];m[i]=m[i].map((v,j)=>sub(v,mul(c,m[k][j])))}
 }
 return m.map(row=>row[5]);
}
function vals(x,d=10){
 const a=add(Q(1),x),b=add(Q(2),x);
 const f=add(div(Q(-1),a),div(Q(4),b));
 const s=sub(add(Q(d),x),mul(Q(2),add(div(Q(1),a),div(Q(1),b))));
 return [div(mul(f,f),s),add(div(Q(1),a),div(Q(16),b))];
}
function stencil(x,y){return mul(Q(1,2),x.reduce((t,v,i)=>add(t,div(y[i],x.reduce((p,z,j)=>i===j?p:mul(p,sub(v,z)),Q(1)))),Q(0)))}
for(let i=0;i<160;i++){
 const x=Q(i,40),[R,C]=vals(x),v=solve(x,l.map(n=>Q(n)));
 ok(eq(R,dot(r.map(n=>Q(n)),v)),'full cross Green vs Schur');ok(eq(add(R,C),dot(l.map(n=>Q(n)),v)),'full self Green vs Schur');
}
let v=l.map(n=>Q(n));for(let i=0;i<3;i++)v=solve(Q(0),v);
ok(eq(dot(r.map(n=>Q(n)),v),Q(-3,49)),'independent zero-node second coefficient');
ok(eq(dot(l.map(n=>Q(n)),v),Q(144,49)),'independent positive full self coefficient');
let vv=l.map(n=>Q(n));for(let i=0;i<3;i++)vv=solve(Q(0),vv,4);
ok(eq(dot(r.map(n=>Q(n)),vv),Q(27,2)),'same source, positive sign at d=4');
for(let i=12;i<=160;i++){
 const x=[1,4,9].map(k=>Q(k,i*i)),c=x.map(v=>vals(v));
 const dr=stencil(x,c.map(v=>v[0])),dc=stencil(x,c.map(v=>v[1]));
 ok(stencil(x,x.map(v=>vals(v,4)[0]))[0]>0n,'opposite sign with same source');
 ok(dr[0]<0n,'exact negative retained stencil');ok(add(dr,dc)[0]>0n,'exact positive full self stencil');
}
// The actual native mesh nodes, and omitted j=0 time-domain stencil.
// The direct cosine sum check is deliberately separate from rational fixtures.
for(let N=40;N<=120;N++){
 const xs=[1,2,3].map(k=>4*Math.sin(Math.PI*k/N)**2);
 const h=xs.map((x,i)=>1/xs.reduce((p,y,j)=>i===j?p:p*(x-y),1));
 function schur(x){const f=-1/(1+x)+4/(2+x);return f*f/(10+x-2/(1+x)-2/(2+x))}
 const D=xs.reduce((p,x,i)=>p+h[i]*schur(x)/2,0);
 const time=Array.from({length:N},(_,j)=>Array.from({length:N},(_,k)=>Math.cos(2*Math.PI*k*j/N)*schur(4*Math.sin(Math.PI*k/N)**2)/N).reduce((x,y)=>x+y,0));
 const omitted=h.reduce((s,b,i)=>s+b*time.reduce((t,y,j)=>j?t+Math.cos(2*Math.PI*(i+1)*j/N)*y:t,0)/2,0);
 ok(D<0,'actual native nodes');ok(Math.abs(D-omitted)<1e-7,'literal finite grid subtraction');
}
console.log(count+' checks passed');
