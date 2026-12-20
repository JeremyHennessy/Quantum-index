import assert from "node:assert/strict";
let checks=0;const ok=(b)=>{assert.ok(b);checks++};
const bit=(x,j)=>(x>>j)&1;
for(let n=1;n<=3;n++){
 const q=1<<n,g=q*q, size=q*q*4;
 function encode(t,b,f,h){return (t|(b<<n))|(f<<(2*n))|(h<<(2*n+1))}
 function get(x){const t=x&(q-1),b=(x>>n)&(q-1),f=bit(x,2*n),h=bit(x,2*n+1);return[t,b,f,h]}
 function C(x,c){const[t,b,f,h]=get(x);return encode(t^c,b,f,h)}
 function D(x,d){const[t,b,f,h]=get(x);return encode(t,b^d,f,h)}
 function S(x){const[t,b,f,h]=get(x);return encode(b,t,f^1,h)}
 const pow=(a,b)=>BigInt(a)**BigInt(b);
 const tr=(x,i)=>{const[t,b]=get(x);return bit(b,i)?-1:1};
 const p=x=>{const[t,b,f,h]=get(x);let r=BigInt(2+(f===h?2:0));for(let i=0;i<n;i++)r*=tr(x,i)===1?pow(2+i,2):1n;return r};
 const pb=x=>{const[t,b,f,h]=get(x);let r=BigInt(2+(f===h?2:0));for(let i=0;i<n;i++)r*=pow(2+i,2)+1n;return BigInt(q)*r};
 const F=x=>{const [, ,f,h]=get(x);return f===h?1n:-1n};
 let signed=0n, corrected=0n, retained=0n;
 for(let x=0;x<size;x++){
  const sx=S(x);
  ok(S(sx)===x && F(sx)===-F(x));
  let total=0n;const marked=Array(q).fill(0n);
  for(let c=0;c<q;c++)for(let d=0;d<q;d++){
   const z=C(D(x,d),c);
   ok(S(C(x,c))===D(sx,c)&&S(D(x,d))===C(sx,d));
   total+=p(z);
   for(let j=0;j<q;j++){let u=1;for(let i=0;i<n;i++)if(bit(j,i))u*=tr(z,i);marked[j]+=BigInt(u)*p(z)}
  }
  ok(total===pb(x));ok(pb(C(x,q-1))===pb(x)&&pb(D(x,q-1))===pb(x));
  for(let j=0;j<q;j++){let v=BigInt(q*(2+(get(x)[2]===get(x)[3]?2:0)));for(let i=0;i<n;i++)v*=pow(2+i,2)+(bit(j,i)?-1n:1n);ok(marked[j]===v)}
  const lambda=pb(x)<pb(sx)?pb(x):pb(sx);
  ok(lambda<=pb(x)&&lambda<=pb(sx));
  signed+=F(x)*p(x)*BigInt(g);
  corrected+=F(x)*(pb(x)-lambda);
  retained+=F(x)*lambda;
 }
 ok(retained===0n&&signed===corrected);
}
console.log(checks+" exact center-orbit checks");
