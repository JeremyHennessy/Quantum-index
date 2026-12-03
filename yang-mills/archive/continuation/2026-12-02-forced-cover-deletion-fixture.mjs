// Exact integer fixtures for signed covers; scaling all weights is not assumed.
const overlap=(a,b)=>a.some(x=>b.includes(x));
const sub=(a,b)=>a.every(x=>b.includes(x));
const diff=(a,b)=>a.filter(x=>!b.includes(x));
function exact(flags,addresses){
 let gas=0n,mark=0n;
 for(let mask=0;mask<2**addresses.length;mask++){
  let picked=addresses.filter((_,i)=>(mask>>i)&1);
  if(picked.some((x,i)=>picked.slice(i+1).some(y=>overlap(x.S,y.S))))continue;
  if(picked.some(x=>!sub(x.I,flags)||flags.some(f=>x.S.includes(f)&&!x.I.includes(f))))continue;
  if(!flags.every(f=>picked.some(x=>x.I.includes(f))))continue;
  gas+=picked.reduce((v,x)=>v*x.K,1n);
  mark+=picked.reduce((v,x,i)=>v+x.z*picked.reduce((w,y,j)=>i===j?w:w*y.K,1n),0n);
 }
 return {gas,mark};
}
const check=(flags,A)=>{
 const full=exact(flags,A);
 const one=A.reduce((v,x)=>!x.z?v:v+x.z*exact(diff(flags,x.I),A.filter(y=>!overlap(x.S,y.S))).gas,0n);
 if(full.mark!==one)throw Error("one deletion");
 return full;
};
for(let e=1;e<=16;e++)for(let a=1;a<=16;a++) {
 const A=[
 {S:[0,1],I:[1],K:BigInt(a),z:3n},
 {S:[0,1,2],I:[1],K:0n,z:5n},
 {S:[3,4],I:[3],K:BigInt(e+2),z:0n},
 {S:[3,6],I:[3],K:-2n,z:0n},
 {S:[5],I:[5],K:2n,z:0n}];
 const flags=[1,3,5], split=check(flags,A);
 if(split.gas!==BigInt(a*e*2)||split.mark!==BigInt(8*e*2))throw Error("factorization");
 const cross={S:[0,1,2,3],I:[1,3],K:7n,z:11n};
 const joined=check(flags,[...A,cross]);
 if(joined.gas!==split.gas+14n||joined.mark!==split.mark+22n)throw Error("crossing");
}
console.log("256 disconnected + 256 joined signed integer cover fixtures passed.");
