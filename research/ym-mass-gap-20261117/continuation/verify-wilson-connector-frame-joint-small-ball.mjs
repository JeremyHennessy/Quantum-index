// Exact checks (Node.js): quaternion score identity and periodic packet separation.
const ck=(v,m)=>{if(!v)throw Error(m)};
const I=[0,2,0,0],J=[0,0,2,0],K=[0,0,0,2],one=[2,0,0,0];
const neg=x=>x.map(v=>-v), sub=(x,y)=>x.map((v,i)=>v-y[i]), adj=([a,b,c,d])=>[a,-b,-c,-d], sq=x=>x.reduce((s,v)=>s+v*v,0);
const mul=([a,b,c,d],[A,B,C,D])=>[a*A-b*B-c*C-d*D,a*B+b*A+c*D-d*C,a*C-b*D+c*A+d*B,a*D+b*C-c*B+d*A];
const unit2=[...([one,I,J,K].flatMap(x=>[x,neg(x)])),...Array.from({length:16},(_,k)=>[0,1,2,3].map(i=>k>>i&1?1:-1))];
let identities=0, routing=0;
for(const A of unit2)for(const B of unit2)for(const x of unit2)for(const q of [I,J,K]){
 const y=mul(q,x).map(z=>z/2);ck(sq(y)===4&&y.reduce((s,z,i)=>s+z*x[i],0)===0,"orthonormal");
 const lhs=sub(mul(A,q),mul(q,A)).map(z=>4*z);
 const ex=sub(mul(A,x),mul(x,B)),ey=sub(mul(A,y),mul(y,B));
 const rhs=mul(sub(ey.map(z=>2*z),mul(q,ex)),adj(x));
 ck(sq(sub(lhs,rhs))===0,"commutator identity");
 ck(sq(lhs)<=32*(sq(ex)+sq(ey)),"energy inequality");
 identities++;
}
for(const l of [4,6,8,10])for(let a=0;a<l;a++)for(let b=0;b<l;b++)for(let c=0;c<l;c++){
 const r=[a,b,c], step=(u,i)=>u.map((x,j)=>(x+(i===j?1:0))%l);
 const key=(u,i)=>u.join()+":"+i;
 const faces=[];
 for(const [i,j] of [[0,1],[0,2],[1,2]])faces.push([key(r,i),key(step(r,i),j),key(step(r,j),i),key(r,j)]);
 for(let j=0;j<3;j++)ck(faces.filter(f=>f.includes(faces[j][1])).length===1,"private connector");
 for(let lag=2;lag<=l-2;lag++){
  const v=[(a+lag)%l,b,c], other=[];
  for(const [i,j] of [[0,1],[0,2],[1,2]])other.push(...[key(v,i),key(step(v,i),j),key(step(v,j),i),key(v,j)]);
  ck(!faces.flat().some(e=>other.includes(e)),"edge disjoint beyond a coordinate lag one");
 }
 routing++;
}
console.log({identities,routing});
