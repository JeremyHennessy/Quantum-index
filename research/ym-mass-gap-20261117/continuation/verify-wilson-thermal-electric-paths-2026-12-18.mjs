// Exact path and character consistency checks; not a numerical Wilson experiment.
let checks=0;
const ck=x=>{if(!x) throw Error("check "+checks);checks++};
function walk(n,r,min){if(!r)return [min];return [n-1,n+1].filter(x=>x>=0).flatMap(x=>walk(x,r-1,Math.min(min,x)))}
for(let k=1;k<=18;k++)for(let r=0;r<=8;r++)for(let z=0;z<=4;z++){
 const n=k+z,s=k-r;
 const vals=walk(n,r,n);
 for(const d of vals)ck(d>=s);
 if(n>=r)ck(Math.min(...vals)===n-r);
}
// χ_n for integer-scaled trace X/s, represented over denominator s^n.
for(let s=1n;s<=13n;s++)for(let X= -2n*s;X<=2n*s;X++){
 let a=1n,b=X; ck(b<=2n*s&&b>=-2n*s);
 for(let n=2n;n<=40n;n++){
  [a,b]=[b,X*b-s*s*a]; const lim=(n+1n)*s**n;
  ck(b<=lim&&b>=-lim);
 }
}
console.log(checks+" exact consistency checks passed");
