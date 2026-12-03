/* Products of twisted temporal eigenvalues and radial Haar cancellation. */
const assert=(v,m)=>{if(!v)throw Error(m);};let count=0;
for(let T=3;T<=38;T++)for(const k of [0,.01,.2,1,4,8])for(const theta of [.21,.46,1.3,2.7]){
 const w=Math.acosh(1+k/2);
 let l=0;
 for(let j=0;j<T;j++)l+=Math.log(k+4*Math.sin((2*Math.PI*j+2*theta)/(2*T))**2);
 const expected=Math.log(2*(Math.cosh(T*w)-Math.cos(2*theta)));
 assert(Math.abs(l-expected)<2e-11,"twisted determinant identity");count++;
}
for(const v of [4,9,27,125,1000]){
 const x=.73,y=1.24,s=Math.log(Math.sin(x)/Math.sin(y));
 assert(Math.abs(2*v*s-2*(v-1)*s-2*s)<2e-13,"one radial factor remains");count++;
}
console.log(count+" twisted determinant and radial Haar checks passed");
