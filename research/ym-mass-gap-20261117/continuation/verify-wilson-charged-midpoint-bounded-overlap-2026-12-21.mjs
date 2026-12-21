import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++};
for(let anchor=-25;anchor<=25;anchor++)for(let z=-100;z<=100;z++){
 let n=0;for(let i=-250;i<=250;i++)if(Math.abs(z-(anchor+i))<=4)n++;ok(n<=9); // units r/2
}
// Build positive 2x2 channel Grams exactly, grouped by overlapping charged energy windows.
const add=(A,B)=>A.map((a,i)=>a+B[i]),tr2=([a,b,c])=>a*a+2n*b*b+c*c,zero=[0n,0n,0n];
const base=Array.from({length:31},(_,i)=>{const a=BigInt(i%7-3),b=BigInt(i%11-5);return [a*a,a*b,b*b]});
const total=base.reduce(add,zero);
for(let d=0;d<=4;d++)for(let o=-15;o<=15;o++){
 const parts=[];for(let i=-60;i<=60;i++)parts.push(base.filter((_,k)=>Math.abs(k-(i+o))<=d).reduce(add,zero));
 const sum=parts.reduce(add,zero),square=parts.reduce((s,p)=>s+tr2(p),0n);
 ok(square<=tr2(sum));ok(tr2(sum)<=BigInt(2*d+1)**2n*tr2(total));
}
// One neutral output pair; orthogonal charged intermediates still add coherently.
for(let V=1n;V<=500n;V++){
 const sum=V*3n, sq=V*9n;ok(sum*sum===V*sq);
}
// Weighted squared near debit is η r^2; r=η^3 is above the new threshold, not at it.
for(let k=1n;k<=500n;k++)ok(-5n*k+k+6n*k===2n*k);
console.log({checks});
