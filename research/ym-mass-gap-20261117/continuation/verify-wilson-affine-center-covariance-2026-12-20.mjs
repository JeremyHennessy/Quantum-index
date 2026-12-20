import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++;};
const bits=x=>Array.from({length:5},(_,j)=>x>>j&1);
const support=(a,d)=>(a&d)===a;
for(const basis of [[31],[3,6,24],[7,14,28],[5,10,17,28],[1,2,4,8,16]]){
 const B=[...basis.reduce((s,v)=>new Set([...s,...[...s].map(x=>x^v)]),new Set([0]))];
 for(let eta=0;eta<32;eta++){
  const X=B.map(x=>x^eta), w=x=>bits(x).reduce((a,b,j)=>a*(b?BigInt(j+2):BigInt(j+7)),1n);
  const Z=X.reduce((a,x)=>a+w(x),0n),Dmap=new Map();
  const direct=Array.from({length:5},()=>Array(5).fill(0n));
  const block=Array.from({length:5},()=>Array(5).fill(0n));
  for(const x of X)for(const y of X){
   const I=x&y,D=x^y,W=w(x)*w(y);
   const key=I+':'+D;
   if(!Dmap.has(key))Dmap.set(key,{x,y,D,W,k:0n});
   const u=Dmap.get(key);ok(u.W===W);u.k++;
   for(let i=0;i<5;i++)for(let j=0;j<5;j++)direct[i][j]+=W*BigInt(((x>>i&1)-(y>>i&1))*((x>>j&1)-(y>>j&1)));
  }
  for(const {x,y,D,W,k} of Dmap.values()){
   const S=B.filter(a=>support(a,D));ok(k===BigInt(S.length));ok(S.includes(D));
   for(let p=0;p<5;p++)if(D>>p&1){
    const C=bits(D).map((v,q)=>v&&S.every(z=>(z>>p&1)===(z>>q&1))?q:-1).filter(q=>q>=0);
    const min=Math.min(...S.filter(z=>z>>p&1).map(z=>bits(z).reduce((a,b)=>a+b,0)));
    ok(C.length<=min);
    for(const q of C)block[p][q]+=k*W*BigInt(((x>>p&1)-(y>>p&1))*((x>>q&1)-(y>>q&1)));
   }
  }
  for(let p=0;p<5;p++)for(let q=0;q<5;q++){
   const ep=X.reduce((a,x)=>a+w(x)*BigInt(x>>p&1),0n),eq=X.reduce((a,x)=>a+w(x)*BigInt(x>>q&1),0n);
   const epq=X.reduce((a,x)=>a+w(x)*BigInt((x>>p&1)*(x>>q&1)),0n);
   ok(block[p][q]===direct[p][q]);ok(direct[p][q]===2n*(Z*epq-ep*eq));
  }
 }
}
console.log(checks+' exact affine-weight and covariance checks');
