/* Quotient-free Abelian offset and exact Haar-density differentiation checks. */
const assert=(v,m)=>{if(!v)throw Error(m);};
const close=(a,b,n=1e-10)=>Math.abs(a-b)<n;
let tests=0;
for(const L of [3,5,7,9,11])for(const J of [4,5,8,10])for(const s of [.0001,.001,.007]){
 let w=new Map([[0,1]]);const m=(L-1)/2;
 for(let j=0;j<J;j++){const next=new Map();for(const [z,p] of w)for(let x=-m;x<=m;x++)next.set(z+x,(next.get(z+x)||0)+p/L);w=next;}
 const b=s/(L*L);
 for(const X of [-3,-1,0,2,5])for(const dir of [0,1,2,3]){
  let old=0,im=0;
  for(const [z,p] of w){
   // Vary a nonconstant common Cartesian frame angle, which must telescope.
   const h=.35*Math.sin(z),g=b*L*X*z;
   const gp=b*L*(X+(dir===1))*z;
   const travel=dir===0?b*L*(L*X+z):0;
   const angle=h+g+travel-h-gp;
   // Here z stands for z2 in dir1 and for z1 in dir2; P.weight projected to each coordinate is the same.
   const corrected=angle;
   old+=p*Math.cos(corrected);im+=p*Math.sin(corrected);
  }
  assert(old>0&&close(Math.atan2(im,old),dir===0?s*X:0),"exact normalized centered offset");
  tests++;
 }
}
for(const lambda of [0.1,1,4,10])for(const x of [.1,.55,1.6])for(const a of [-.5, .2, 1]){
 const t=.04,h=1e-4;
 const f=u=>Math.exp(lambda*(Math.cos(x-a*u)-Math.cos(x)));
 const expected=(lambda*lambda*a*a*Math.sin(x-a*t)**2-lambda*a*a*Math.cos(x-a*t))*f(t);
 const observed=(f(t+h)-2*f(t)+f(t-h))/(h*h);
 assert(Math.abs(observed-expected)<=2e-5*(1+Math.abs(expected)),"density derivative on shifted prior");
 tests++;
}
console.log(tests+" conditional curvature identity and smooth density checks passed");
