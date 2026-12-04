// Exact finite checks (BigInt fractions): not Wilson sampling.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n};
const r=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const sum=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const minus=a=>[-a[0],a[1]];
const mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>r(a[0]*b[1],a[1]*b[0]);
const pow=(a,j)=>r(a[0]**BigInt(j),a[1]**BigInt(j));
const one=r(1),zero=r(0);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const check=(ok)=>{if(!ok)throw Error("certificate");checks++};
let checks=0,seed=3972853;
const rr=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16)%19-9;

const sign=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];
const eig=[one,r(1,2),r(1,4),r(1,8)];
const ids=[0,1,2,3], arr=fn=>ids.map(fn), dot=(a,b)=>a.reduce((s,x,i)=>sum(s,mul(x,b[i])),zero);
const avg=a=>mul(r(1,4),a.reduce(sum,zero));
const signed=(l,z)=>mul(r(l),z);
const transform=(P,i,j)=>avg(ids.map(x=>ids.reduce((s,y)=>sum(s,signed(sign[i][x]*sign[j][y],P[x][y])),zero)));
const coeff=(u,k)=>avg(u.map((x,i)=>signed(sign[k][i],x)));
for(let s=0;s<125;s++){
 const h=1+s%5, a=eig.map(q=>pow(q,h));
 const Q=arr(i=>arr(j=>avg(a.map((x,k)=>signed(sign[k][i]*sign[k][j],x)))));
 const map=arr(i=>arr(j=>r(rr())));
 const F=arr(i=>arr(j=>mul(r(1,2),sum(map[i][j],map[j][i]))));
 const O=arr(i=>arr(j=>mul(r(1,2),sum(map[i][j],minus(map[j][i])))));
 const P=arr(i=>arr(j=>mul(Q[i][j],F[i][j]))),B=arr(i=>arr(j=>mul(Q[i][j],O[i][j])));
 const u=P.map(x=>x.reduce(sum,zero)),uO=B.map(x=>x.reduce(sum,zero));
 const ghat=arr(k=>div(coeff(u,k),sum(one,a[k])));
 const g=arr(i=>ghat.reduce((x,u,k)=>sum(x,signed(sign[k][i],u)),zero));
 const C=arr(i=>arr(j=>mul(Q[i][j],sum(g[i],g[j]))));
 const R=arr(i=>arr(j=>sum(P[i][j],minus(C[i][j]))));
 for(const j of ids){check(eq(transform(R,0,j),zero));check(eq(transform(R,j,0),zero));}
 const nu=avg(u.map(z=>pow(z,2))),ng=avg(g.map(z=>pow(z,2)));
 check(sum(nu,minus(ng))[0]>=0n);
 const o2=avg(arr(i=>dot(Q[i],O[i].map(z=>pow(z,2)))));
 let cost=zero;
 for(const k of ids.slice(1))cost=sum(cost,div(pow(coeff(uO,k),2),sum(one,minus(a[k]))));
 check(sum(mul(r(1,2),o2),minus(cost))[0]>=0n);
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const E=transform(P,i,j),S=transform(B,i,j);
  check(eq(sum(pow(sum(E,S),2),pow(sum(E,minus(S)),2)),mul(r(2),sum(pow(E,2),pow(S,2)))));
 }
 const J=arr(i=>arr(j=>r(sign[1][i]*sign[2][j]+sign[2][i]*sign[1][j],4)));
 const Mark=arr(i=>arr(j=>div(J[i][j],Q[i][j])));
 for(const k of ids)check(eq(transform(J,k,0),zero));
 check(eq(transform(J,1,2),one));
 check(eq(mul(Mark[0][1],Q[0][1]),J[0][1]));
}
console.log(JSON.stringify({checks}));