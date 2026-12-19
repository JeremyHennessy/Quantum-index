import assert from 'node:assert/strict';
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function F(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const add=(x,y)=>F(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const neg=(x)=>F(-x[0],x[1]);const sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>mul(x,F(y[1],y[0]));const sq=x=>mul(x,x);
const one=F(1),two=F(2);let count=0;
const eq=(a,b)=>{assert.deepEqual(a,b);count++;};
for(let d=2;d<=110;d++)for(let p=1;p<d;p++){
 const r=F(p,d), rr=sq(r), a=sub(one,r), X=div(sq(a),r), varX=div(r,sub(one,rr)); // h=Z=1
 const B=mul(F(1,2),mul(X,varX)); // divide every entry by sqrt(2)
 const C_edge=neg(mul(F(1,4),mul(sq(a),add(one,rr))));
 const V_middle=mul(F(1,2),mul(X,rr));
 const scalar_bridge=div(mul(varX,add(neg(C_edge),V_middle)),rr);
 const clock_bridge=div(mul(varX,add(C_edge,V_middle)),rr);
 eq(scalar_bridge,div(sub(one,rr),mul(F(4),r)));
 eq(clock_bridge,mul(neg(div(X,two)),B));
 eq(scalar_bridge,mul(add(two,div(X,two)),B));
 eq(add(scalar_bridge,clock_bridge),mul(two,B));
 const stationary_normalized_anti=mul(F(1,8),sub(div(one,rr),rr));
 const placement=neg(mul(F(1,4),mul(sub(add(div(one,rr),rr),two),B)));
 eq(add(stationary_normalized_anti,placement),scalar_bridge);
}
const moment=n=>F(2n**BigInt(n+1)-1n,n+1);
const expected=[[292,3175],[33,425],[50404,776209]];
for(let j=2;j<=4;j++){
 const A=moment(j),B=moment(j+2),D=moment(j+4),v=div(B,D);
 const residual=(u)=>add(sub(A,mul(F(2),mul(u,B))),mul(sq(u),D));
 const min=residual(v);
 eq(div(min,A),F(...expected[j-2]));
 for(let n=-200;n<=200;n++){
  const u=F(n,127);
  eq(sub(residual(u),min),mul(D,sq(sub(u,v))));
 }
}
console.log(count+' exact checks passed');
