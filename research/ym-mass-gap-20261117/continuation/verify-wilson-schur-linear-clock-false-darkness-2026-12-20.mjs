// Exact 4x4 Wilson Schur-clock countercontrol (standard JS, no dependencies).
let checks=0;
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const sum=x=>x.reduce(add,q(0)),sq=x=>mul(x,x),lt=(a,b)=>sub(a,b)[0]<0n;
const chk=x=>{if(!x)throw Error("assertion "+checks);checks++;};
const eq=(a,b)=>chk(sub(a,b)[0]===0n);
const dot=(a,b)=>sum(a.map((v,i)=>mul(v,b[i])));
const one=q(1),d=[q(2),q(4)], B=[[q(1),q(1)],[q(2),q(-2)]], g=q(3,2);
for(let n=32;n<=1024;n++){
 const x=q(1,n), xx=sq(x), ds=d.map(v=>sub(v,x));
 const W=(i,j,t)=>sum(B.map((row,k)=>div(mul(row[i],row[j]),mul(sq(d[k]),sub(d[k],t)))));
 const wp=W(0,1,x),wpp=W(1,1,x),w0=W(0,1,q(0));
 const hard=sub(sub(one,mul(g,x)),mul(xx,wpp));
 const v=div(mul(xx,wp),hard);
 const e=add(add(mul(g,x),mul(xx,W(0,0,x))),mul(mul(xx,wp),v));
 const retained=[one,v],z=B.map((row,i)=>neg(div(dot(row,retained),ds[i])));
 const A=(i,j)=>add(i!==j?q(0):i===0?e:one,sum(B.map((row,k)=>div(mul(row[i],row[j]),d[k]))));
 const L=[0,1].map(i=>[A(i,0),A(i,1),B[0][i],B[1][i]]);
 L.push([B[0][0],B[0][1],d[0],q(0)],[B[1][0],B[1][1],q(0),d[1]]);
 const eigen=[...retained,...z];
 eigen.forEach((v,i)=>eq(dot(L[i],eigen),mul(x,v)));
 eq(w0,q(1,16)); eq(W(1,1,q(0)),q(3,16));
 chk(lt(q(1,2),hard));chk(lt(hard,one));
 chk(lt(mul(q(1,16),xx),v));chk(lt(v,mul(q(1,4),xx)));
 const M=dot(eigen,eigen), weight=div(sq(v),M);
 chk(lt(one,M));chk(lt(M,q(4)));
 chk(lt(div(sq(xx),q(1024)),weight));
 chk(lt(weight,div(sq(xx),q(16))));
 const quadratic=div(mul(xx,w0),sub(sub(one,mul(g,x)),mul(xx,W(1,1,q(0)))));
 const cube=mul(xx,x);
 chk(lt(sub(v,quadratic),cube));
 chk(lt(sub(quadratic,v),cube));
 chk(lt(mul(g,x),e));chk(lt(e,mul(q(2),x)));
}
console.log(JSON.stringify({checks,exact_cases:993,result:"passed"}));