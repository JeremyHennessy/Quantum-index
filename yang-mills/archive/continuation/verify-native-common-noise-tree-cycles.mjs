import assert from 'node:assert/strict';
const I=[1,0,0,0],p=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],star=([a,...x])=>[a,...x.map(t=>-t)],sub=(a,b)=>a.map((x,i)=>x-b[i]),n2=x=>x.reduce((t,y)=>t+y*y,0);
const noise=(h,k)=>[Math.cos(h),...[0,1,2].map(i=>i===k%3?Math.sin(h)*(k<3?1:-1):0)];
let total=0;
for(let n=1;n<=24;n++){
 const S=[noise(.11*n,n%6),noise(.18*n,(2*n)%6)],a=.04*n+.12,r=Math.cos(a),s=(4*r*r-1)/3;
 // Shared tree stem (0,1); remaining tree edges (1,2), (1,3);
 // chords (2,3) and (1,3) in two distinguishable channels of this fixture.
 for(const ell of [2,3]){
  let mean=0,ms=0,size=0;
  for(let k=0;k<6**(ell+1);k++){
   let z=k;const W=[];for(let j=0;j<ell+1;j++){W.push(noise(a,z%6));z=Math.floor(z/6);}
   let L=W[0],R=W[0];if(ell===3)L=p(L,W[1]);R=p(R,W[ell-1]);
   const A=p(p(p(L,W[ell]),S[0]),star(R)),B=p(p(p(L,W[ell]),S[1]),star(R)),D=sub(S[0],S[1]),v=A[0]-B[0];
   assert.ok(Math.abs(n2(sub(A,B))-n2(D))<1e-12);total++;
   mean+=v;ms+=v*v;size++;
  }
  const D=sub(S[0],S[1]),d=n2(D);
  assert.ok(Math.abs(mean/size-r**ell*D[0])<1e-12);total++;
  assert.ok(Math.abs(ms/size-(d+s**ell*(4*D[0]**2-d))/4)<1e-12);total++;
 }
}
console.log(total+" exact shared-stem, chord and trace moment checks passed");
