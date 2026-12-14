// Exact second-order slot and two-loop recoupling tests. Run with Node.
const ok=(x,m)=>{if(!x)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const f=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);const g=gcd(n,d)*(d<0n?-1n:1n);return[n/g,d/g]};
const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>f(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const pow=(a,n)=>f(a[0]**BigInt(n),a[1]**BigInt(n));
const zero=f(0), one=f(1);
const sq=x=>mul(x,x);
const plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const prod=(a,b)=>[0,1,2].map(n=>Array.from({length:n+1},(_,i)=>mul(a[i],b[n-i])).reduce(add,zero));
const mat=(a,b)=>a.map((row,i)=>row.map((_,j)=>row.map((x,k)=>prod(x,b[k][j])).reduce(plus,[zero,zero,zero])));
const fixed=a=>a.map(row=>row.map(x=>[f(x),zero,zero]));
let polynomials=0;
for(const scales of [[1,2,3],[2,2,5],[1,1,1],[0,1,3],[0,0,2]]) {
 const v=[[1,2,-3],[2,-2,1],[-3,1,0]], vp=fixed(v), v2=mat(vp,vp);
 const m=v.map((row,i)=>row.map((x,j)=>[f(i===j?1:0),f(x),mul(v2[i][j][0],f(1,2))]));
 const h=fixed(scales.map((x,i)=>scales.map((y,j)=>i===j?x:0)));
 const k=mat(h,h), a=mat(mat(m,k),m), j=mat(mat(h,mat(m,m)),h);
 let an=a, jn=j;
 for(let N=1;N<=12;N++) {
   for(let mask=1;mask<7;mask++) {
     let actual=zero,expected=zero;
     for(let i=0;i<3;i++)if(mask&(1<<i)){
       actual=add(actual,add(an[i][i][2],neg(jn[i][i][2])));
       for(let l=0;l<3;l++)if(!(mask&(1<<l)))expected=add(expected,mul(f(v[i][l]**2),add(pow(k[l][l][0],N),neg(pow(k[i][i][0],N)))));
     }
     ok(eq(actual,expected),"independent truncated power coefficient");polynomials++;
   }
   an=mat(an,a);jn=mat(jn,j);
 }
}
let cg=0,pairs=0;
for(let n=0;n<=40;n++)for(const sign of [-1,1]){
 const r=n+sign;if(r<0)continue;
 const dim=n+1;let u=zero,d=zero;
 for(let k=0;k<=n;k++){
  // Square of the two product basis projection coefficients, from the SU(2) ladder.
  const pu=f(n+1-k,dim),pd=f(k+1,dim);
  u=add(u,sign>0?pu:add(one,neg(pu)));d=add(d,sign>0?pd:add(one,neg(pd)));
 }
 const projected=div(add(sq(u),sq(d)),f(dim*(r+1)));
 ok(eq(u,d)&&eq(projected,f(r+1,2*dim)),"crossing color CG contraction");cg++;
}
for(let n=0;n<25;n++)for(let N=1;N<=6;N++){
 const d=f(n+2,n+1),a=pow(f(1,n+1),N),b=pow(f(1,n+2),N);
 const da=add(a,neg(b)),weighted=add(mul(d,a),neg(div(b,d)));
 const lhs=add(mul(d,add(mul(a,b),neg(sq(a)))),div(add(mul(a,b),neg(sq(b))),d));
 ok(lhs[0]<0n&&eq(lhs,neg(mul(da,weighted))),"exact signed pairing");pairs++;
}
const t=f(1,4),bessel=f(1,4),site=mul(f(2),sq(t)),mid=mul(mul(f(8),sq(t)),pow(bessel,4));
ok(eq(site,f(1,8))&&eq(mid,f(1,512)),"isotropic leading coefficient");
console.log({polynomials,cg,pairs,isotropic:["1/8","1/512"]});
