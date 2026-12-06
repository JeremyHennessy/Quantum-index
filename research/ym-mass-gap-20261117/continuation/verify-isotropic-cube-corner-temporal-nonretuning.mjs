let checks=0;
const ok=x=>{if(!x)throw Error("cube temporal certificate"); checks++};
const dirs=[0,1,2], vs=Array.from({length:8},(_,j)=>dirs.map(i=>j>>i&1));
const faces=dirs.flatMap(i=>[0,1].map(side=>({i,side})));
const edges=vs.flatMap((x,j)=>dirs.filter(i=>x[i]===0).map(i=>({x,j,i})));
function eps(i,j,k){return (i-j)*(j-k)*(k-i)>0?1:-1}
// Outward orientation; on a face normal to i, along edge axis j,
// the boundary direction sign also depends on the remaining side k.
const B=faces.map(({i,side})=>edges.map(({x,i:j})=>{
 if(i===j||x[i]!==side)return 0;
 const k=3-i-j;
 return eps(i,j,k)*(2*side-1)*(1-2*x[k]);
}));
const soft=dirs.map(i=>edges.map((_,e)=>B[2*i+1][e]-B[2*i][e])); // actual W column divided by sqrt(8)
const dot=(v,w)=>v.reduce((a,x,j)=>a+x*w[j],0);
for(let i=0;i<3;i++)for(let j=0;j<3;j++)ok(dot(soft[i],soft[j])===(i===j?8:0));
for(let e=0;e<12;e++)ok(soft.reduce((s,c)=>s+c[e]*c[e],0)===2);
const I=(u,v)=>+(u===v);
for(let vertex=0;vertex<8;vertex++){
 const a=vs[vertex].map(x=>2*x-1);
 const touches=e=>e.j===vertex||e.j+(1<<e.i)===vertex;
 const corner=dirs.map(i=>dirs.map(j=>edges.reduce((m,e,l)=>m+(touches(e)?soft[i][l]*soft[j][l]:0),0)));
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)ok(corner[i][j]===3*I(i,j)-a[i]*a[j]);
 const H=dirs.map(i=>dirs.map(j=>4*I(i,j)-corner[i][j])); // doubled H_s - 4 H_t
 const diag=dirs.map(i=>H[i][i]);ok(diag.every(d=>d===2));
 const off=H.flatMap((v,i)=>v.filter((_,j)=>i!==j));ok(dot(off,off)===6);
 // (4 v²/3) * ||H_off||², v²=1/32, H was doubled.
 ok(16*4*dot(off,off)===3*32*4);
}
// Exact quadratic field r_4=3-2 sqrt(2), r^-1=3+2 sqrt(2).
const r=[3,-2],inv=[3,2];
ok(r[0]+inv[0]===6&&r[1]+inv[1]===0);
for(let n=0;n<=400;n++)for(let m=0;m<=12;m++){
 const temporal=[-r[0]*(n+m)-inv[0]*n+2*n+m, -r[1]*(n+m)-inv[1]*n];
 ok(temporal[0]===-4*n-2*m&&temporal[1]===2*m);
}
// Existing outward correction enclosures imply the selected T to O detuning.
const d=10n**36n,l=1414213562373095048801688724209698078n,h=l+1n;
ok(l*l<2n*d*d&&h*h>2n*d*d);
const qL=17n*d-12n*h,qU=17n*d-12n*l;
const cL=2115802453203n*10n**22n,cU=2115802453208n*10n**22n;
ok(100n*cL>71n*qU&&100n*cU<73n*qL);
console.log(checks);
