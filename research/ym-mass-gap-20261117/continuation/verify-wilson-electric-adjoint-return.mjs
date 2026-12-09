// Exact torus geometry, quaternion Haar moments, and rational return weights.
const ck=q=>{if(!q)throw Error("electric return fixture failure")};
const L=7, v=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++)for(let k=0;k<7;k++)v.push([i,j,k]);
const inc=(x,j)=>x.map((n,k)=>k===j?(n+1)%L:n);
const e=(v,j)=>(v[0]*L*L+v[1]*L+v[2])*3+j;
function p(x,i,j){return [e(x,i),e(inc(x,i),j),e(inc(x,j),i),e(x,j)]}
const faces=v.flatMap(x=>[[0,1],[0,2],[1,2]].map(([i,j])=>p(x,i,j)));
function toggle(fs){const q=new Set;for(const f of fs)for(const a of f)q.has(a)?q.delete(a):q.add(a);return q;}
let incidence=0,positions=0;
for(const x of v)for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
  const f=p(x,i,j), mid=p(inc(x,i),i,j), h=p(inc(inc(x,i),i),i,j);
  const A=toggle([f,h]),B=toggle([f,mid,h]);ck(A.size===8&&B.size===8);
  for(const [S,goal] of [[A,[1004,22,1,0,2]],[B,[1002,24,1,2,0]]]){
    const m=[0,0,0,0,0];
    for(const face of faces){m[face.filter(a=>S.has(a)).length]++;incidence++}
    ck(m.every((c,k)=>c===goal[k]));
  }
  positions++;
}
// 24-cell vertices scaled by two; direct second/fourth Haar moment check on S^3.
const W=[];
for(let i=0;i<4;i++)for(const s of [-2,2])W.push([0,1,2,3].map(j=>j===i?s:0));
for(let i=0;i<16;i++)W.push([0,1,2,3].map(j=>i&(1<<j)?1:-1));
let moment=0;
const d=(i,j)=>+(i===j);
for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  ck(W.reduce((a,q)=>a+q[i]*q[j],0)===24*d(i,j));moment++;
  for(let k=0;k<4;k++)for(let l=0;l<4;l++){
    ck(W.reduce((a,q)=>a+q[i]*q[j]*q[k]*q[l],0)===16*(d(i,j)*d(k,l)+d(i,k)*d(j,l)+d(i,l)*d(j,k)));moment++;
  }
}
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
function r(a,b=1){a=BigInt(a);b=BigInt(b);ck(b!==0n);if(b<0n){a=-a;b=-b;}const h=gcd(a,b);return [a/h,b/h];}
const add=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]),inv=a=>r(a[1],a[0]),neg=a=>r(-a[0],a[1]),su=(a,b)=>add(a,neg(b));
const pow=(a,n)=>n<0?pow(inv(a),-n):r(a[0]**BigInt(n),a[1]**BigInt(n));
const G=a=>r(a[1]+a[0],a[1]-a[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let rational=0;
for(let i=3;i<=34;i++)for(let j=1;j<i;j++){
 const x=r(j,4*i),y=r(j,7*i+1);
 const [c0,c1,cA,cB]=[G(pow(x,2)), add(mul(r(1,16),G(x)),mul(r(3,16),G(mul(x,y)))),
   mul(r(1,4),add(G(pow(x,-2)),G(mul(pow(y,4),pow(x,-2))))),
   add(mul(r(1,16),G(inv(x))),mul(r(3,16),G(mul(pow(y,3),inv(x)))))]
 const direct=mul(r(2),su(add(cA,mul(r(1,4),c0)),add(c1,cB)));
 const reduced=su(mul(r(1,2),G(mul(pow(y,4),pow(x,-2)))),
   mul(r(3,8),add(G(mul(x,y)),G(mul(pow(y,3),inv(x))))));
 ck(eq(direct,reduced));rational++;
}
const r2=r(1,16),h2=r(1,24);
const D4=su(mul(pow(h2,4),pow(r2,-2)),mul(r(3,4),add(mul(r2,h2),mul(pow(h2,3),inv(r2)))));
ck(eq(D4,r(-85,41472)));ck(eq(mul(r(1,4),mul(r(4),D4)),r(-85,41472)));
console.log(JSON.stringify({positions,incidence,moment,rational,leadingD4:D4.map(String)}));
