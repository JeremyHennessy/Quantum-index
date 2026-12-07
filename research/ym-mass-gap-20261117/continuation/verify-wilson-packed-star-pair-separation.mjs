// Integer checks of the exact leading two-variable finite-difference identity.
let n=0; const ok=x=>{if(!x)throw Error("failed "+n);++n;};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const d2=rows=>rows.reduce((s,a,i)=>s+[1n,-2n,1n][i]*a,0n);
const stencil=m=>d2(m.map(row=>d2(row)));
let z=13n;const rand=()=>{z=(z*48271n)%2147483647n;return z%29n-14n;};
for(let trial=0;trial<1600;trial++){
 const u=Array.from({length:4},()=>[rand(),rand(),rand()]), x0=[rand(),rand(),rand()],y0=[rand(),rand(),rand()];
 const a=BigInt(1+trial%17), b=BigInt(1+trial%11), steps=[-1n,0n,1n];
 const G=steps.map(i=>steps.map(j=>{
   const x=[x0[0]+i*a,x0[1],x0[2]],y=[y0[0],y0[1]+j*b,y0[2]], q=[x,y,...u];
   let r=0n;for(let k=0;k<q.length;k++)for(let l=k+1;l<q.length;l++){const d=q[k].map((t,c)=>t-q[l][c]);r+=dot(d,d);}
   const s=q.reduce((p,v)=>p.map((x,c)=>x+v[c]),[0n,0n,0n]);
   ok(r===6n*q.reduce((sum,t)=>sum+dot(t,t),0n)-dot(s,s));return r; // r=2d
 }));
 ok(stencil(G)===0n);
 ok(stencil(G.map(row=>row.map(t=>t*t)))===200n*a*a*b*b);
 // 1728 * [d/24 - d^2/432] = 36r-r². Any per-variable addition vanishes.
 const R=G.map((row,i)=>row.map((t,j)=>36n*t-t*t+(rand()*0n)+17n*BigInt(i)**3n-41n*BigInt(j)**4n));
 ok(stencil(R)===-200n*a*a*b*b);
}
console.log(n+" exact checks passed");
