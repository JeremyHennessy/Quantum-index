import assert from "node:assert/strict";
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const conj=a=>[a[0],-a[1],-a[2],-a[3]];
const one=[1,0,0,0];
const basis=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const calc=(n)=>{
 const a=2*Math.PI/n;
 const F=(i,j)=>1+.37*Math.sin(a*i+a*j)+.21*Math.cos(2*a*i-a*j);
 const at=(i,j,s)=>{
  const t=a*(s===0?.4+.18*Math.sin(a*j):-.2+.3*Math.cos(a*i));
  return s===0?[Math.cos(t),Math.sin(t),0,0]:[Math.cos(t),0,Math.sin(t),0];
 };
 const idx=(i,j,s)=>2*(n*((i+n)%n)+((j+n)%n))+s;
 const G=Array.from({length:2*n*n},()=>[0,0,0]);
 let bare=0,point=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   let val=0;
   for(const d of [-1,1])for(const [len,w] of [[1,-2],[2,.5]]){
    let u=i,v=j,es=[];
    for(const [s,k,dir] of [[0,len,d],[1,1,d],[0,len,-d],[1,1,-d]])for(let l=0;l<k;l++){
     const e=u+(s===0&&dir<0?-1:0),f=v+(s===1&&dir<0?-1:0);
     const q=at(e,f,s);es.push({q:dir>0?q:conj(q),dir,slot:idx(e,f,s)});
     if(s===0)u+=dir;else v+=dir;
    }
    const left=[one],right=[one];
    for(const {q} of es)left.push(mul(left.at(-1),q));
    for(let l=es.length-1;l>=0;l--)right.unshift(mul(es[l].q,right[0]));
    val+=w*(1-left.at(-1)[0]);
    for(let l=0;l<es.length;l++){
     const {q,dir,slot}=es[l];
     for(let c=0;c<3;c++){
      const dq=dir>0?mul(q,basis[c]):mul(conj(basis[c]),q);
      G[slot][c]-=w*F(i,j)*mul(mul(left[l],dq),right[l+1])[0];
     }
    }
   }
   point=Math.max(point,Math.abs(val));bare+=F(i,j)*val;
 }
 const max=Math.max(...G.flat().map(Math.abs));
 return {a,max,point,bare:bare/(n*n)};
};
const xs=[24,40,64,100].map(calc);
for(let i=1;i<xs.length;i++){
 const before=xs[i-1],after=xs[i];
 // Check sampled upper-envelope orders; finite-size data are not a theorem.
 assert.ok(after.max/before.max<1.5*(after.a/before.a)**5);
 assert.ok(after.point/before.point<1.5*(after.a/before.a)**6);
}
console.log(JSON.stringify(xs));

for(const n of [16,32,64]){
 let hsum=0;
 for(let i=0;i<n;i++){
  const a=j=>j%2===0?1:-1;
  const u=a(i+1)-a(i),rx=a(i+2)-a(i),ry=2*u;
  // Average over the two long-axis choices in this plane.
  hsum+=.5*(rx*rx-4*u*u+ry*ry-4*u*u);
 }
 assert.ok(hsum/n===-8);
}
console.log("Six refinement ratio checks and three exact checkerboard curvature checks");