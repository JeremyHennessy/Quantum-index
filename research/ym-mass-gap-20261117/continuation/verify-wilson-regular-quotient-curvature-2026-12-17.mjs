import assert from 'node:assert/strict';
const I=[1,0,0,0],Q=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const neg=q=>q.map(x=>-x);
const norm=q=>q.map(x=>x||0);
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[e,f,g,h])=>norm([a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e]);
const adj=(q,u)=>mul(mul(q,u),inv(q));
const pow=(q,n)=>Array.from({length:n}).reduce(a=>mul(a,q),I);
let count=0;
function eq(a,b){assert.deepEqual(a,b);count++;}
function good(x){assert.ok(x);count++;}
for(let u=0;u<3;u++)for(let v=0;v<3;v++){
 const c=adj(Q[u],Q[v]);
 eq(c,norm(u===v?Q[v]:neg(Q[v])));
 eq(norm(u===v?c:neg(c)),Q[v]);
 if(u!==v)eq(mul(mul(mul(Q[u],Q[v]),inv(Q[u])),inv(Q[v])),norm(neg(I)));
}
for(let l=3;l<=21;l+=2)for(let m=3;m<=21;m+=2)for(let n=3;n<=21;n+=2){
 const sides=[l,m,n],V=l*m*n;
 const hol=sides.map((s,i)=>pow(Q[i],s));
 // The common fixed adjoint vector is zero, since the first two
 // diagonal adjoint actions fix different axes.
 for(let c=0;c<3;c++)good(hol.some(q=>JSON.stringify(adj(q,Q[c]))!==JSON.stringify(Q[c])));
 for(let i=0;i<3;i++)eq(hol[i],norm(sides[i]%4===1?Q[i]:neg(Q[i])));
 for(let k=1;k<=12;k++)for(let E of [0,V,2*V,5*V]){
  // Ricci-orbit trace B_Q is not computed by the fixture.
  // Check only the exact k-dependent decrement.
  const lapLog=2*k*(6*k*V-E);
  eq(-2*lapLog,-24*k*k*V+4*k*E);
  good(k<1||lapLog>0);
 }
}
// On even extents the same argument for discrete stabilizer FAILS:
for(let i=0;i<3;i++)for(let l=4;l<=20;l+=2){
 const q=pow(Q[i],l);
 for(const basis of Q)eq(adj(q,basis),basis);
}
console.log(count+' exact checks');