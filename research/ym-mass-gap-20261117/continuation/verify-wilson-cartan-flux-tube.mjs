// Integer flux wrapping and exact quaternion mixed-difference enclosure.
const assert=(x,m)=>{if(!x)throw Error(m);};
let flux=0, mixed=0, color=0;
for(let n=3;n<=45;n++)for(const m of [1,3,17,64]){
 const modulo=(x)=>((x%(n*n))+n*n)%(n*n);
 const a=(i,j)=>i===n-1?-m*n*j:0, b=(i,j)=>m*i;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 const k=a(i,j)+b((i+1)%n,j)-a(i,(j+1)%n)-b(i,j);
 assert(modulo(k)===modulo(m),"periodic flux face");flux++;
 }
}
const H=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const neg=a=>a.map((x,i)=>i?-x:x), sub=(a,b)=>a.map((x,i)=>x-b[i]), norm2=a=>a.reduce((s,x)=>s+x*x,0n);
const id=[1n,0n,0n,0n], den=[5n,0n,0n,0n], product=xs=>xs.reduce(H,id), eq=(a,b)=>!sub(a,b).some(Boolean);
let s=10215;const ran=n=>((s=(Math.imul(s,1664525)+1013904223)>>>0)%n);
function unit(){const a=[3n,0n,0n,0n];a[1+(ran(12)>>>2)]=(ran(7)%2?4n:-4n);return a;}
for(let k=0;k<1200;k++){
 const u=Array.from({length:4},unit),v=Array.from({length:4},unit),h=Array.from({length:4},()=>ran(2)?unit():den);
 const orient=k%16;
 const expand=(w)=>{
  const step=w.map((x,i)=>(orient>>i)&1?[neg(x),neg(h[i])]:[h[i],x]);
  const replaced=step.map(xs=>product(xs));
  const start=product(w.map((x,i)=>H(den,(orient>>i)&1?neg(x):x)));
  const full=sub(product(replaced),start);
  let partial=[0n,0n,0n,0n];
  for(let m=1;m<16;m++){
    const line=step.map(([x,y],i)=>(m>>i)&1?((orient>>i)&1?H(x,sub(y,den)):H(sub(x,den),y)):((orient>>i)&1?H(x,den):H(den,y)));
    const out=product(line);partial=partial.map((a,i)=>a+out[i]);
  }
  assert(eq(full,partial),"one shift insertion in every term");return full;
 };
 const result=sub(expand(u),expand(v)), U=u.reduce((a,x,i)=>{const z=norm2(sub(x,v[i]));return z>a?z:a;},0n),K=h.reduce((a,x)=>{const z=norm2(sub(x,den));return z>a?z:a;},0n);
 // At most 16 mixed telescoping terms with one each of link and shift differences;
 // all remaining six quaternion factors have norm 5.
 assert(norm2(result)<=256n*5n**12n*U*K,"mixed difference bound");mixed++;
}
const I=[0n,1n,0n,0n];
for(let a=-12n;a<=12n;a++)for(let b=-12n;b<=12n;b++){
 const x=[0n,0n,a,b], y=[0n,0n,b,-a];
 assert(eq(sub(H(x,y),H(y,x)),I.map(z=>-2n*(a*a+b*b)*z)),"negative charged commutator");color++;
}
console.log(JSON.stringify({flux,mixed,color}));

