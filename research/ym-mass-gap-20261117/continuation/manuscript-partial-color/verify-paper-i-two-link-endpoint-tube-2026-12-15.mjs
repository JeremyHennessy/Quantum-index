// Run with Node. Finite exact endpoint-gradient and commutator audits.
import assert from "node:assert/strict";
let checks=0; let ck=(v)=>{checks++;assert.ok(v)};
for(const L of [8,16]) {
 const w=x=>(x+L)%L, sh=(p,j,h=1)=>p.map((v,i)=>i===j?w(v+h):v);
 const a=(p,i)=>{const [t,x,y,z]=p,s=(-1)**(t+x+z),u=(-1)**y;
  return s*(4+3*u)*([2,-1,0,-1][i]);};
 const da=(p,i,j)=>a(sh(p,i),j)-a(p,j)-a(sh(p,j),i)+a(p,i);
 const b=(p,i,j)=>((i===0&&(j===1||j===3))&&p[2]%2===0)?da(p,i,j):0;
 const res=(p,i,j)=>8*b(p,i,j)-7*da(p,i,j);
 let n=0,sel=0,tot=0;
 for(let t=0;t<L;t++)for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const p=[t,x,y,z];
  for(let i=0;i<4;i++){
   // The edit cochain must be antisymmetrized when requesting j<i.
   const signed=(q,i,j)=>i<j?res(q,i,j):-res(q,j,i);
   let d=0;for(let j=0;j<4;j++)if(i!==j)d+=signed(p,i,j)-signed(sh(p,j,-1),i,j);
   ck(d===0);
  }
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){tot+=da(p,i,j)**2;sel+=b(p,i,j)**2;}
  n++;
 }
 ck(8*sel===7*tot && n===L**4);
}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), mul=(a,b)=>[
a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=a=>[a[0],-a[1],-a[2],-a[3]], unit=a=>a.map(v=>v/Math.sqrt(dot(a,a)));
for(let j=1;j<=1000;j++){
 const A=unit([Math.sin(j),Math.sin(2*j),Math.sin(3*j),Math.sin(5*j)]);
 const B=unit([Math.cos(j),Math.cos(7*j),Math.cos(3*j),Math.cos(11*j)]);
 const u=A.slice(1),v=B.slice(1),c=mul(mul(A,B),mul(inv(A),inv(B)));
 ck(Math.abs((1-c[0])-2*(dot(u,u)*dot(v,v)-dot(u,v)**2))<1e-12);
}
const pow=1/(4*(8/7));ck(pow===7/32);
console.log("PASS "+checks+" finite checks");
