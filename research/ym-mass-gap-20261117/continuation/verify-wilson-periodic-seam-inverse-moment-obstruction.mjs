// Radial compact single-square diagnostic and independent algebra controls.
// Angular quadrature, finite character cutoffs and iteration are NOT proof of spectrum.
let checks=0; const ok=(x)=>{if(!x)throw Error("failed "+checks);checks++};
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const norm=a=>{const s=Math.sqrt(dot(a,a));return a.map(x=>x/s)};
const mul=(A,x)=>A.map(a=>dot(a,x));
function radial(beta,gamma,d,S=1536){
 let k=Array(d).fill(0), M=Array.from({length:d},()=>Array(d).fill(0)),H=M.map(row=>row.slice());
 for(let j=1;j<S;j++){
  const z=Math.PI*j/S,s=Math.sin(z), h=1-Math.cos(z);
  const v=Array.from({length:d},(_,n)=>Math.sin((n+1)*z));
  const w=Math.exp(-beta*h),m=Math.exp(-gamma*beta*h);
  for(let i=0;i<d;i++){
   k[i]+=w*s*v[i]/(i+1);
   for(let l=0;l<d;l++){
    const a=m*v[i]*v[l]*(2/S); M[i][l]+=a; H[i][l]+=a*h;
   }
  }
 }
 const p=k.map(x=>(x/k[0])**2);
 const A=M.map((row,i)=>row.map((x,j)=>x*p[i]*p[j]));
 const C=H.map((row,i)=>row.map((x,j)=>x*p[i]*p[j]));
 function power(seed,against){
  let v=seed;for(let i=0;i<320;i++){let w=mul(A,v);if(against){const s=dot(w,against);w=w.map((x,j)=>x-s*against[j]);}v=norm(w)}
  const L=dot(v,mul(A,v));const residual=Math.hypot(...mul(A,v).map((x,j)=>x-L*v[j]));
  ok(residual<1e-11);return [L,v];
 }
 const [L,u]=power(norm(p),null);const [J,v]=power(norm(p.map((x,i)=>x*(i%2?1:-1))),u);
 return [J/L,Math.abs(dot(u,mul(C,v)))/Math.sqrt(L*J)];
}
for(const beta of [10,18,24]){
 const data=[0.7,1,1.5].map(g=>[radial(beta,g,21),radial(beta,g,30)]);
 for(const [left,right] of data){ok(Math.abs(left[0]-right[0])<1e-8);ok(Math.abs(left[1]-right[1])<1e-8);ok(right[1]>0.005)}
 ok(data[0][1][0]>data[1][1][0]&&data[1][1][0]>data[2][1][0]);
 console.log("compact radial numerical diagnostic",beta,data.map(x=>x[1]));
}
for(let N=2;N<=100;N++){
 const vacuumSuppression=BigInt(N-2);const inverseEnhancement=5n*BigInt(N)*BigInt(N)-4n*BigInt(N);
 ok(inverseEnhancement>vacuumSuppression);
 for(let g=0;g<=N/2;g++)ok(N-g-2>=Math.ceil(N/2)-2);
}
console.log(checks+" diagnostics passed");
