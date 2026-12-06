const choose=(xs,k)=>k===0?[[]]:xs.flatMap((x,i)=>choose(xs.slice(i+1),k-1).map(y=>[x,...y]));
const V=[0,1,2,3,4,5],E=choose(V,2),T=choose(V,3).filter(t=>t[0]===0);
const n=24,K=6,q=K>>1,k=6;
const R2=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J2=(q+1)**2+q*(q+1)*(2*q+1)/3,R3=(k+1)*(k+2)*(k+3)/6;
let checks=0;const test=v=>{if(!v)throw Error('failed '+checks);checks++};
const inside=(t,e)=>t.includes(e[0])===t.includes(e[1]);
for(const C of choose(E,2))test(T.some(t=>C.every(e=>inside(t,e))));
const M=choose(E,3).filter(m=>new Set(m.flat()).size===6);
test(M.length===15);
for(const t of T){
 const suitable=M.filter(m=>m.filter(e=>inside(t,e)).length===2);
 test(suitable.length===9);
 for(const m of suitable)for(let mask=0;mask<8;mask++){
  let cnt=0,hit=false,unions=true;
  for(let i=0;i<3;i++){
   if(mask&(1<<i)){cnt++;if(inside(t,m[i]))hit=true;}
   unions=unions&&!!(mask&(7^(1<<i)));
  }
  test(unions===(cnt>=2));
  test(!unions||hit);
 }
}
// Independently count products of highest-weight multiplicities.
function mult(s){
 let a=[1];
 for(let j=0;j<s;j++){
  const out=Array(a.length+n).fill(0);
  for(let x=0;x<a.length;x++)for(let y=0;y<=n;y++)out[x+y]+=a[x];
  a=out;
 }
 return w=>{let z=(n*s-w)/2;return z>=0&&Number.isInteger(z)?(a[z]??0)-(a[z-1]??0):0};
}
const R=(s,cut)=>Array.from({length:cut+1},(_,m)=>mult(s)(m)*mult(6-s)(m)).reduce((a,b)=>a+b);
let j=0;
for(let a=0;a<=K;a+=2)for(let b=0;b<=K;b+=2)for(let c=0;c<=2*n;c+=2)
 if(Math.abs(a-b)<=c&&c<=a+b)j++;
test(R(2,K)===R2);test(R(3,K)===R3);test(j===J2);test(R(3,3*n)===7825);
test(R2===370&&J2===44&&R3===84);
test(2*R2-J2+10*R3===1536);
test(7825-(2*R2-J2+10*R3)===6289);
console.log({checks,R2,J2,R3,selectedRank:1536,survivors:6289});
