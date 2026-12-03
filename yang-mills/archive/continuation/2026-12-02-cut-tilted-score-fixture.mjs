/* Numerical integration of the exact score-moment recursion on a compact periodic test. */
const assert=(v,m)=>{if(!v)throw Error(m);};let checks=0;
for(const beta of [.1,.5,2,8,20,50,100,160])for(const shift of [0,.2,1.1,1.8])for(const b of [.12,.4])for(const p of [1,2,3,4]){
 let m=0,r=0,z=0;
 for(let i=0;i<8192;i++){
   const x=(i+.5)*2*Math.PI/8192-shift;
   const H=1-Math.cos(x)+b*(1-Math.cos(2*x+.3));
   const a=beta*(Math.sin(x)+2*b*Math.sin(2*x+.3));
   const b2=beta*(Math.cos(x)+4*b*Math.cos(2*x+.3));
   const w=Math.exp(-beta*H);
   m+=w*a**(2*p);r+=(2*p-1)*w*a**(2*p-2)*b2;z+=w;
 }
 assert(Math.abs(m-r)<=2e-12*(z+Math.abs(m)),"periodic Haar score recursion");
 checks++;
}
console.log(checks+" compact score-recursion checks passed");
