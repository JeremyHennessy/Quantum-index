// Simpson checks of the exact shell coefficient and a log-weighted gapless comparator.
let n=4096,s=0;
for(let j=0;j<=n;j++){const u=j/n;s+=(j===0||j===n?1:j%2?4:2)*u*u*(1-u*u)/(3*n);}
if(Math.abs(s-2/15)>1e-12)throw Error('shell constant');
let checks=0;
for(const T of [4,16,256,65536]){
 const sa=T**-2, sb=2*sa;
 const weightLower=sa*(sb-sa)/(1+Math.log(1/sa))**2;
 if(!(weightLower*(T**4)*(1+2*Math.log(T))**2>.99))throw Error('log weight');
 checks++;
}
console.log(JSON.stringify({radial:s,coefficient:2*Math.PI*s,checks}));