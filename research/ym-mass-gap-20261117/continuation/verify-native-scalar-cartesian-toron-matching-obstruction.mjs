// Exact modular Cartan flux, local gauges, and first-variation bookkeeping.
// Does not evaluate the opaque native Lean section or sample Wilson.
let faces=0, links=0, gauges=0, signs=0;
const D=[0,1,2,3], dirs=D.flatMap(i=>D.filter(j=>j>i).map(j=>[i,j]));
function ck(v){if(!v)throw Error("flux certificate")}
const points=(X)=>X.flatMap(a=>X.flatMap(b=>X.flatMap(c=>X.map(d=>[a,b,c,d]))));
for(const L of [3,4,5,6,7,8]){
 const LL=L*L, mod=x=>(x%LL+LL)%LL, coord=x=>(x%L+L)%L;
 const ix=x=>x.reduce((z,v)=>L*z+v,0), xplus=(x,i,s=1)=>x.map((v,k)=>i===k?coord(v+s):v);
 const all=points(Array.from({length:L},(_,i)=>i));
 for(const [mu,nu] of dirs)for(const k of [1,-1]){
  const E=(x,i)=>i===nu?k*x[mu]:(i===mu&&x[mu]===L-1?-L*k*x[nu]:0);
  const gradient=Array.from({length:4*all.length},()=>[0,0,0,0,0,0]);
  for(const x of all)dirs.forEach(([i,j],d)=>{
   const y=xplus(x,i), z=xplus(x,j);
   const p=mod(E(x,i)+E(y,j)-E(z,i)-E(x,j));
   ck(p===mod(i===mu&&j===nu?k:0));faces++;
   if(p!==0){
    ck(p===mod(k));
    gradient[4*ix(x)+i][d]++;
    gradient[4*ix(y)+j][d]++;
    gradient[4*ix(z)+i][d]--;
    gradient[4*ix(x)+j][d]--;
   }
  });
  for(const row of gradient){ck(row.every(c=>c===0));links++;}
  const local=points([-1,0,1]);
  for(const b of [[0,0,0,0],[L-1,L-1,L-1,L-1],[0,L-1,0,L-1],[1,1,1,1]]){
   const y=z=>z.map((c,i)=>coord(c+b[i]));
   const diff=(z,i)=>E(y(z),i)-(i===nu?k*z[mu]:0);
   const dis=(z)=>{let X=[-1,-1,-1,-1], s=0;
    for(const i of D)while(X[i]<z[i]){s+=diff(X,i);X[i]++;}
    return mod(s)};
   for(const z of local) for(const i of D)if(z[i]<1){
    const zz=z.map((c,j)=>j===i?c+1:c);
    ck(mod(dis(zz)-dis(z))===mod(diff(z,i)));gauges++;
   }
  }
 }
}
for(let N=1;N<=21;N++)for(let B=1;B<=21;B++)for(let S=1;S<=21;S++)for(let c=-6;c<=6;c++){
 ck(Math.max(Math.abs(N-c*B),Math.abs(N+c*S))>=N); signs++;
}
console.log(JSON.stringify({faces,links,gauges,signs,checks:faces+links+gauges+signs}));
