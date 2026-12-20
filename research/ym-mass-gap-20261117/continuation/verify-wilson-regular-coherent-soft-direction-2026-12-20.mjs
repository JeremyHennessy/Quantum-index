// Exact quaternion commutator and orientation-orbit checks. Run with node.
let n=0;const ck=x=>{if(!x)throw Error("check "+n);n++};
const qmul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const forms=[];
for(let i=1n;i<=18n;i++)for(let j=1n;j<=18n;j++)forms.push([i*i-j*j,2n*i*j,i*i+j*j]);
for(const [a,b,d] of forms)for(const [x,y,z] of forms){
 const A=[a,b,0n,0n],B=[x,0n,y,0n],q=qmul(qmul(qmul(A,B),inv(A)),inv(B));
 ck(q[0]===d*d*z*z-2n*b*b*y*y);
}
const E=[[0,1],[0,2],[1,2],[0,3],[1,3],[2,3]];
const permutations=x=>x.length?x.flatMap((a,i)=>permutations(x.filter((_,j)=>i!==j)).map(p=>[a,...p])):[[]];
const MAP=permutations([0,1,2,3]).map(q=>E.map(([i,j])=>E.findIndex(([a,b])=>a===Math.min(q[i],q[j])&&b===Math.max(q[i],q[j]))));
for(let code=0;code<729;code++){
 const base=E.map((_,i)=>BigInt(Math.floor(code/3**i)%3-1));
 let cov=0n,g2=0n,sg=0n,sh=0n,pts=0n,vs=0n,vt=0n;
 for(const p of MAP){
  const z=p.map(j=>base[j]),S=z[0]+z[1]+z[2],T=z[3]+z[4]+z[5],G=S-T,H=z[1]+z[2];
  pts++;sg+=G;sh+=H;g2+=G*G;cov+=G*H;vs+=S*S;vt+=T*T;
 }
 ck(vs===vt);ck(sg===0n);ck(3n*(pts*cov-sg*sh)===pts*g2-sg*sg);
}
console.log(n+' exact checks');
