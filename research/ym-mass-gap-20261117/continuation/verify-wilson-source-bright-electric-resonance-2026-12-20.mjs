import assert from 'node:assert/strict';
const Q=10n**65n;
let checks=0;
function ck(v){assert(v);checks++}
function i(n,a,b){
 const sq=[a*a,b*b],den=2n*b;
 let t=Q, d=1n,lo=0n,hi=0n;
 for(let j=1;j<=n;j++){t*=a;d*=den*BigInt(j)}
 for(let k=0;k<=70;k++){
   lo+=t/d;hi+=(t+d-1n)/d;
   t*=sq[0];d*=den*den*BigInt(k+1)*BigInt(k+n+1);
 }
 ck(2n*a*a<den*den*72n*BigInt(n+72));
 hi+=(2n*t+d-1n)/d;
 return [lo,hi];
}
const mul=(x,y)=>[x[0]*y[0]/Q,(x[1]*y[1]+Q-1n)/Q];
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]];
const div=(x,y)=>{
 ck(y[0]>0n);
 return [Q*x[0]/y[1],(Q*x[1]+y[0]-1n)/y[0]];
};
const prod=(ids,I)=>ids.map(j=>I[j]).reduce(mul,[Q,Q]);
const L=[2,10,4,4],R=[1,9,5,5];
const low=Array.from({length:12},(_,n)=>i(n,40169n,10000n));
const high=Array.from({length:12},(_,n)=>i(n,40170n,10000n));
ck(prod(L,low)[0]>prod(R,low)[1]);
ck(prod(L,high)[1]<prod(R,high)[0]);
const I=low.map((u,n)=>[u[0],high[n][1]]);
const terms=(ids,fn)=>ids.map(fn).reduce(add,[0n,0n]);
const deriv=(ids)=>terms(ids,(n,j)=>mul(add(I[n-1],I[n+1]),prod(ids.filter((_,k)=>k!==j),I)));
ck(deriv(L)[1]<deriv(R)[0]); // twice the ordinary derivative
const logD=(n)=>add([Q*BigInt(n)*10000n/40170n,(Q*BigInt(n)*10000n+40168n)/40169n],div(I[n+1],I[n]));
ck(terms(L,logD)[1]<terms(R,logD)[0]); // independent derivative identity
const n=[0n,8n,4n,4n],m=[1n,9n,3n,3n];
let nn=1n,dd=1n;
for(let k=0;k<4;k++){
 ck(m[k]===n[k]+1n||m[k]===n[k]-1n);
 nn*=m[k]+1n; dd*=2n*(n[k]+1n);
}
ck(nn*45n===4n*dd);
console.log(`${checks} exact checks passed`);
