import assert from "node:assert/strict";
let checks=0;
function g(a,b){while(b){let t=a%b;a=b;b=t}return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);const c=g(a<0n?-a:a,b);return [a/c,b/c]}
const add=(x,y)=>q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]);
const cmp=(x,y)=>x[0]*y[1]<=y[0]*x[1];
const f=n=>{let t=1n;for(let j=2n;j<=n;j++)t*=j;return t};
const pow=([a,b],i)=>q(a**i,b**i);
function yes(b){assert.ok(b);checks++}
for(let m=2n;m<=36n;m++)yes(f(2n*m+2n)>=30n*f(2n*m));
yes(cmp(mul(q(1,24),q(30,29)),q(1,20)));
for(let b=2n;b<=32n;b++)for(let a=1n;a<=b;a++){
 let x=q(a,b),low=q(0);
 for(let i=2n;i<=10n;i++)low=add(low,mul(pow(x,2n*i),q(1,f(2n*i))));
 let high=add(low,mul(pow(x,22n),q(30n,29n*f(22n))));
 yes(cmp(high,mul(q(1,20),pow(x,4n))));
 yes(cmp(add(mul(q(1,2),pow(x,2n)),high),mul(q(11,20),pow(x,2n))));
 for(let c=a;c<=b;c++){
  const eta=q(c,b);
  // Coefficient of inverse fifth remainder bounded pointwise by η² × first.
  yes(cmp(pow(x,3n),mul(x,pow(eta,2n))));
  // Exact leading-placement inverse-fifth coefficient equals inverse-first.
  const lhs=mul(pow(x,4n),pow([x[1],x[0]],5n));
  assert.deepEqual(lhs,[x[1],x[0]]);checks++;
 }
}
console.log(checks+" rational coefficient checks");
