// Integer moment geometry and independent seeded Gaussian mixture; run with node.
function verified(){
const assert=(a,b)=>{if(!a)throw Error(b)},edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const dot=(a,b)=>a.reduce((s,v,k)=>s+v*b[k],0),one=(v,i)=>v.map((x,j)=>+(j===i));
const norm=a=>Math.hypot(...a),det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
const mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,x,i)=>s+x*b[i][j],0)));
const format=(x,y)=>[x,y].map(edge=>edge.join('')).join(':');
let frame=0,jac=0,mat=0;
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
const a=[1,i/3,j/3,k/3],t=dot(a,a),b=a.slice(1),m=b.map((x,r)=>b.map((y,s)=>(r===s?t:0)-x*y));
assert(Math.abs(det(m)-t*t)<1e-11,'anchored normal Gram');jac++;
const p=a.map(x=>x/Math.sqrt(t));
const cs=edges.map(([i,j])=>p.map((x,k)=>+(k===j)*p[i]-(+(k===i))*p[j]));
const G=cs.map(x=>cs.map(y=>dot(x,y))),sq=mul(G,G);
assert(G.every((r,i)=>r.every((v,j)=>Math.abs(v-sq[i][j])<1e-12)),'rank-three exterior projection');
assert(Math.abs(G.reduce((s,r,i)=>s+r[i],0)-3)<1e-12,'trace');
frame++;
}
const w=e=>new Set(e),intersection=(a,b)=>a.filter(x=>b.includes(x)).length;
const C=edges.map(a=>edges.map(b=>{let m=intersection(a,b);
 // 24 times E[p_i^2 p_j^2] is 3 if equal, 1 otherwise.
 let ee=a.reduce((s,i)=>s+b.reduce((u,j)=>u+(i===j?3:1),0),0);
 // 24 times squared contraction mean: identical=sum of 2 diagonal and 2 cross; overlap=1; disjoint=0.
 let bb=m===2?8:m===1?1:0;
 const value=(bb+ee-6)/6,ex=m===2?5/3:m===1?1/6:-1/3;
 assert(Math.abs(value-ex)<1e-14,format(a,b));mat++;return 6*value;
}));
assert(C.every(r=>r.reduce((s,x)=>s+x,0)===12),'chi-square sum');
const S=mul(C,C);assert(S.every((r,i)=>r.every((x,j)=>x===18*C[i][j]-(i===j?72:0))),'spectrum solves (x-6)(x-12)');
let state=9271;function rnd(){state=(Math.imul(state,1664525)+1013904223)>>>0;return (state+.5)/4294967296;}
function g(){return Math.sqrt(-2*Math.log(rnd()))*Math.cos(2*Math.PI*rnd());}
let n=0,means=Array(6).fill(0),second=Array.from({length:6},()=>Array(6).fill(0));
for(let m=0;m<105000;m++){const raw=Array.from({length:4},g),p=raw.map(x=>x/norm(raw));
 const u=Array.from({length:4},g),v=Array.from({length:4},g),val=edges.map(([i,j])=>(p[i]*u[j]-p[j]*u[i])**2+(p[i]*v[j]-p[j]*v[i])**2);
 n++;for(let i=0;i<6;i++){means[i]+=val[i];for(let j=0;j<6;j++)second[i][j]+=val[i]*val[j];}
}
let err=0;for(let i=0;i<6;i++){assert(Math.abs(means[i]/n-1)<.02,'angular mixture mean');for(let j=0;j<6;j++)err=Math.max(err,Math.abs(second[i][j]/n-means[i]*means[j]/n**2-C[i][j]/6));}
assert(err<.065,'independent gaussian mixture check');
return {frame,jac,mat,samples:n,maximumMonteCarloCovarianceError:err,C6:C};}
console.log(JSON.stringify(verified()));
