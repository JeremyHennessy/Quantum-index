import assert from 'node:assert/strict';
let c=0;const ok=x=>{assert.ok(x);c++};
const slots=7, D=Array.from({length:slots},(_,i)=>i);
for(let a=0;a<slots;a++)for(let b=0;b<slots;b++){
 const exact=D[a]-D[b], clip=k=>Math.min(D[k],3);
 ok((clip(a)-clip(b))**2<=exact**2);
 if(Math.abs(exact)===1){ok(exact**2===1);ok(((-1)**D[a]-(-1)**D[b])**2===4);}
}
for(let p=0;p<16;p++){
 const edge=Array.from({length:4},(_,i)=>(p>>i)&1), switches=edge.map((e,i)=>e!==edge[(i+3)%4]);
 ok(switches.filter(Boolean).length%2===0);
 ok(switches.filter(Boolean).length<=4);
}
for(let n=2;n<=197;n++){
 for(const opposite of [false,true]){
  const s=Array.from({length:n},(_,i)=>opposite&&i%2===1?-1:1),sum=s.reduce((a,b)=>a+b);
  const total=s.reduce((v,a)=>v+s.reduce((q,b)=>q+a*b,0),0);
  ok(total===sum**2);
  ok(s.reduce((v,x)=>v+x*x,0)===n);
 }
}
for(let k=1;k<=4000;k++){const x=k/1500;ok(Math.tanh(x)<=x);}
console.log(c+' checks: exact representation-label, switch and block fixtures, with 4,000 labeled scalar checks');
