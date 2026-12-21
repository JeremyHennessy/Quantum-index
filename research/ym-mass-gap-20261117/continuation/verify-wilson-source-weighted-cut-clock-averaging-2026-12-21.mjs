// Exact matrix checks with integer sine/cosine points and rational denominators.
let n=0; const ok=v=>{if(!v)throw Error("check "+n);n++};
const tr=m=>m.reduce((s,r,i)=>s+r[i],0), mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0)));
const kron=(a,b)=>a.flatMap(r=>b.map(s=>r.flatMap(x=>s.map(y=>x*y))));
const x=[[0,1],[1,0]],d=[[2,0],[0,1]],p=[[1,1],[1,1]],i2=[[1,0],[0,1]];
const sub=(a,b)=>a.map((r,i)=>r.map((x,j)=>x-b[i][j]));
for(let u=1;u<=100;u++)for(let v=0;v<=96;v++){
 const D=u*u+v*v,c=u*u-v*v,s=2*u*v,and=[[2*D,c],[c,2*D]],ani=[[0,-s],[s,0]];
 ok(c*c+s*s===D*D);
 const ar=kron(and,d),ai=kron(ani,d),G=kron(p,x);
 const U=mul(ar,G),V=mul(ai,G);
 ok(tr(sub(mul(U,U),mul(V,V)))===4*(4*D+2*c)**2);
 ok(tr(mul(U,V))===0);
 const delta=u%11+1, clock=kron([[0,0],[0,delta]],i2);
 const cr=sub(mul(clock,ar),mul(ar,clock)),ci=sub(mul(clock,ai),mul(ai,clock));
 ok(cr.flat().reduce((a,b)=>a+b*b,0)+ci.flat().reduce((a,b)=>a+b*b,0)===10*delta*delta*D*D);
}
ok(4*6**2*25===18*200);
ok(4*(16+2)*25===9*200);
console.log(n+" exact assertions");
