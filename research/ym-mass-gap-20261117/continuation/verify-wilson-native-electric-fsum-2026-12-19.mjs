import assert from "node:assert/strict";
let checks=0;
const factorial=(a,b)=>{let d=1n;for(let i=0;i<b;i++)d*=BigInt(a-i);return d};
const choose=(a,b)=>factorial(a,b)/factorial(b,b);
const put=(M,p,q,c)=>{const k=p+","+q,t=(M.get(k)??0n)+c;if(t)M.set(k,t);else M.delete(k)};
const decode=k=>k.split(",").map(Number);
const scale=(a,z)=>new Map([...a].map(([k,c])=>[k,c*z]).filter(([,c])=>c!==0n));
const combine=(...A)=>{const m=new Map();for(const a of A)for(const [k,v] of a)put(m,...decode(k),v);return m};
const mul=(a,b)=>{const m=new Map();for(const [k,c] of a)for(const [j,d] of b){const [p,q]=decode(k),[r,s]=decode(j);
 for(let i=0;i<=Math.min(q,r);i++)put(m,p+r-i,q+s-i,c*d*choose(q,i)*factorial(r,i))
}return m};
const br=(a,b)=>combine(mul(a,b),scale(mul(b,a),-1n));
const par=a=>[...a].sort((x,y)=>x[0].localeCompare(y[0]));
const eq=(x,y)=>{assert.deepEqual(par(x),par(y));checks++};
for(let a=1n;a<=6n;a++)for(let b=-3n;b<=4n;b++)for(let d=2;d<=8;d++){
 const A=new Map([[d+",0",a],["1,0",b]]);
 const R=new Map([["0,2",-a],["1,1",b],["0,0",1n]]);
 const A1=br(A,R),A2=br(A,A1);
 const C0=br(R,A),G0=br(A,C0),L2=scale(br(R,C0),-1n);
 eq(br(A,A2),new Map());
 eq(br(A,br(A,L2)),scale(br(G0,C0),-1n)); // [A,[A,L2]]=[G,C]=-[G0,C0].
 const plus=combine(scale(R,8n),scale(A1,4n),A2),minus=combine(scale(R,8n),scale(A1,-4n),A2);
 const exact=combine(mul(plus,plus),mul(minus,minus),scale(mul(plus,minus),-2n));
 const formula=combine(scale(L2,64n),scale(mul(C0,C0),64n),scale(br(G0,C0),8n));
 eq(exact,formula);
}
for(let n=2n;n<=40n;n++)for(let a=1n;a<=15n;a++)for(let b=a+1n;b<=a+7n;b++){
 const diff1=b**(n-1n)-a**(n-1n), diff2=b**n-a**n;
 assert.ok(n*b*diff1>=(n-1n)*diff2);checks++;
 assert.ok(2n*b*diff1>=diff2);checks++;
}
console.log(checks+" exact commutator and detailed-balance checks");
