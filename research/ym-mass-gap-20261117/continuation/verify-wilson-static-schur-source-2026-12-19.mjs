import assert from 'node:assert/strict';
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>f(-x[0],x[1]),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>mul(x,f(y[1],y[0]));
const zero=f(0),one=f(1), le=(x,y)=>x[0]*y[1]<=y[0]*x[1];
let checks=0;const eq=(x,y)=>{assert.deepEqual(x,y);checks++;};const ok=x=>{assert(x);checks++;};
const pow=(a,k)=>{let r=one;for(let i=0;i<k;i++)r=mul(r,a);return r;};
for(let d=2;d<=12;d++)for(let J=1;J<=8;J++)for(let n=2;n<=80;n++){
 const D=f(d), B=f(J,3), e=f(1,n), b=f(1), A=add(e,div(pow(B,2),sub(D,e)));
 const det=sub(mul(sub(A,e),sub(D,e)),pow(B,2));eq(det,zero);
 const S=sub(A,div(pow(B,2),D)), gamma=add(one,div(pow(B,2),mul(D,sub(D,b))));
 ok(le(e,S));ok(le(S,mul(gamma,e)));
 const lens=sub(div(one,sub(D,e)),add(add(div(one,D),div(e,pow(D,2))),div(pow(e,2),pow(D,3))));
 const error=mul(B,lens);
 eq(lens,div(pow(e,3),mul(pow(D,3),sub(D,e))));
 ok(le(div(pow(error,2),pow(e,5)),mul(b,pow(div(B,mul(pow(D,3),sub(D,b))),2))));
 // For each original eigenvalue, the Feshbach negative inertia changes at that
 // energy, while the hard positive block still has a nonvanishing diagonal.
 const xlo=div(e,f(2)),xhi=mul(e,f(3,2));
 const F=x=>sub(sub(A,x),div(pow(B,2),sub(D,x)));
 ok(le(zero,F(xlo)));ok(le(F(xhi),zero));ok(le(div(pow(B,2),D),A));
}
// A noncommuting two-by-two B*R B check using two unequal diagonal eliminated energies.
const tr=(a)=>a[0].map((_,i)=>a.map(x=>x[i]));
const mm=(A,B)=>A.map(r=>tr(B).map(c=>r.reduce((v,x,i)=>add(v,mul(x,c[i])),zero)));
const ma=(A,B)=>A.map((r,i)=>r.map((x,j)=>add(x,B[i][j])));
const ms=(A,B)=>ma(A,B.map(r=>r.map(neg)));
const sc=(a,A)=>A.map(r=>r.map(x=>mul(a,x)));
const diag=(a,b)=>[[a,zero],[zero,b]];
for(let d=2;d<=12;d++)for(let n=2;n<50;n++){
 const D=diag(f(d),f(d+1)),x=f(1,n),I=diag(one,one),B=[[f(3,2),f(-1,3)],[f(5,4),f(4,5)]];
 const invA=diag(div(one,D[0][0]),div(one,D[1][1]));
 const invB=diag(div(one,sub(D[0][0],x)),div(one,sub(D[1][1],x)));
 const A=[[f(9),f(2)],[f(2),f(6)]];
 const S=ms(A,mm(mm(tr(B),invA),B)), Sch=ms(ms(A,sc(x,I)),mm(mm(tr(B),invB),B));
 const expect=ms(S,sc(x,ma(I,mm(mm(tr(B),mm(invA,invB)),B))));
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)eq(Sch[i][j],expect[i][j]);
}
console.log(checks+' exact checks passed');
