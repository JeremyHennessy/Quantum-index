// Exact consistency checks. Complex root convergence is proved in the report.
const eq=(a,b)=>{if(a!==b)throw Error(String(a)+" != "+String(b))};
const ok=(x,msg)=>{if(!x)throw Error(msg)};
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]}
function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1])}
function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}
function neg(a){return q(-a[0],a[1])}
function div(a,b){return q(a[0]*b[1],a[1]*b[0])}
function check(a,b){eq(a[0],b[0]);eq(a[1],b[1])}
const Z=q(0),O=q(1);
function sum(xs){return xs.reduce(add,Z)}
function fact(n){let r=1n;for(let j=2;j<=n;j++)r*=BigInt(j);return r}
function binom(n,k){return fact(n)/(fact(k)*fact(n-k))}
const catalan=b=>binom(2*b,b)/BigInt(b+1);
const oddF=b=>{let v=1n;for(let i=1;i<=2*b-1;i+=2)v*=BigInt(i);return v};
function s3moment(a,b){return q(oddF(a)*oddF(b),2n**BigInt(a+b)*fact(a+b+1))}
let sphere=0,recursion=0,lower=0,expansion=0,ode=0,shift=0;
for(let j=-80;j<=80;j++){
    const y=q(j,80), y2=mul(y,y);
    check(mul(mul(q(4),y),s3moment(1,0)),y);
    check(mul(q(16),add(mul(y2,s3moment(2,0)),mul(add(O,neg(y2)),s3moment(1,1)))),add(q(2,3),mul(q(4,3),y2)));
    sphere+=2;
}
const N=90;
const m=Array.from({length:2*N+1},(_,j)=>j%2?Z:q(catalan(j/2),4n**BigInt(j/2)));
const k=[Z];
for(let j=1;j<=2*N;j++){
    k.push(add(m[j],neg(sum(Array.from({length:j-1},(_,i)=>mul(q(binom(j-1,i)),mul(k[i+1],m[j-i-1])))))));
    if(j%2)check(k[j],Z);
}
const c=[Z,q(1,4)];
for(let j=1;j<=N;j++){
    if(j>1)c.push(div(sum(Array.from({length:j-1},(_,i)=>mul(c[i+1],c[j-i-1]))),q(2*j+2)));
    const want=mul(q((j%2?1n:-1n)*fact(2*j-1)),c[j]);
    check(k[2*j],want);recursion++;
    const below=q(12*j,48n**BigInt(j));
    ok(c[j][0]*below[1]>=below[0]*c[j][1],"lower recurrence");lower++;
}
for(let n=0;n<2*N-1;n++){
    const Mn=div(m[n],q(fact(n)));
    const Mplus=div(m[n+2],q(fact(n+2)));
    check(Mn,mul(q((n+2)*(n+4)),Mplus));ode++;
}
// Formal x=1/k: if F=1+u x+v x², F^k e^(-u) has
// first shift (v-u²/2)/k. Independently inspect finite F^k weights.
for(let K=3;K<30;K++)for(let j=-12;j<=12;j++){
    const y=q(j,12),y2=mul(y,y), first=div(y,q(K));
    const second=div(add(q(2,3),mul(q(4,3),y2)),q(2*K*K));
    let poly=[O,Z,Z],helper=[O,first,second];
    for(let j=0;j<K;j++)poly=poly.map((_,i)=>sum(Array.from({length:i+1},(_,t)=>mul(poly[i-t],helper[t]))));
    check(poly[1],y);
    check(add(poly[2],neg(div(y2,q(2)))),div(add(q(2),y2),q(6*K)));
    expansion+=2;
}
for(let s=1;s<30;s++)for(let d=-20;d<=20;d++){
    if(!d)continue;
    const S=q(s),D=q(d),dde=div(mul(q(-3),D),S);
    const shift_N=neg(div(mul(mul(S,S),dde),mul(q(6),D)));
    check(shift_N,div(S,q(2)));shift++;
}
console.log({sphere,recursion,lower,ode,expansion,shift});
