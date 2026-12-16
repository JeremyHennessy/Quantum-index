const eps=.25;
const h=(x,d)=>Math.hypot(d*Math.exp(x),-2*Math.sinh(x));
let tests=0;
for(let j=4;j<=34;j++){
 const d=2**-j, eta=1.5*d;
 for(let m=0;m<=80;m++){
  const x=d*m/640,gap=2*h(x,d),amp=(2*d/h(x,d))**2;
  if(gap<eta||gap>2*eta||amp<=3)throw Error("witness band");
  tests++;
 }
 let scaled=0;
 for(let k=j;k<=j+160;k++)scaled+=2**(-eps*k);
 if(Math.abs(scaled/(2**(-eps*j)/(1-2**(-eps)))-1)>1e-11)throw Error("mixture tail");
 tests++;
}
for(let k=4;k<=30;k++){
 const d=2**-k,B=4;
 for(const x of [0,d/16,d/8]){
  const gap=2*h(x,d),ratio=Math.tanh(B*gap/2)/(B*gap/2);
  if(ratio<.9||ratio>1+1e-14)throw Error("thermal comparison");
  tests++;
 }
}
console.log(tests+" band, tail and thermal checks");
