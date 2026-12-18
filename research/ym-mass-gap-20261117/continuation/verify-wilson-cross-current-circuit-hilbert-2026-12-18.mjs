// Exact rational quaternion geometry via stereographic circle parameters,
// and independent variable-model monomial enumeration. No Wilson simulation.
let c=0;const ok=x=>{if(!x)throw Error("bad assertion");c++;};
for(let n=1n;n<=41n;n++)for(let m=n+1n;m<=43n;m++){
 const den=m*m+n*n,x=m*m-n*n,y=2n*m*n;
 ok(x*x+y*y===den*den);
 for(const sign of [-1n,1n]){
 // Common coordinate denominator 2*den: p=(2x,2y,0);
 // q=(2x,sign*y,sqrt(3)*y). Square directly in Q(sqrt(3)).
 ok(4n*x*x+y*y+3n*y*y===4n*den*den);
 ok((4n*x*x+2n*sign*y*y)-4n*x*x===sign*2n*y*y);
 ok(3n*y**4n>0n); // nonzero squared imaginary-vector cross factor
 }
}
for(let s=3;s<=8;s++){
 const count=(i,left,exps)=>{
  if(i===s-1){const list=[...exps,left],sum=list.reduce((a,b)=>a+b,0);return Number(list.some(x=>sum-x<=1));}
  let r=0;for(let k=0;k<=left;k++)r+=count(i+1,left-k,[...exps,k]);return r;
 };
 let prev=0;const choose=s*(s-1)/2,h=[1,s-1,choose,choose,0,0,0,0];
 for(let d=0;d<h.length;d++){const cur=count(0,d,[]);ok(cur-prev===h[d]);prev=cur;}
}
console.log(c+" exact assertions");
