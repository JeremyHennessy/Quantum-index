let checks=0;
const ck=p=>{if(!p)throw Error('check '+checks);checks++};
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
for(let n=0;n<=60;n++){
 const B=(i,j)=>i+j===n&&i>=0&&j>=0&&i<=n&&j<=n?(i%2?-1:1):0;
 for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
  ck(B(j,i)===((-1)**n)*B(i,j));
  ck((n-2*i+n-2*j)*B(i,j)===0);
  const E=(i,j)=>i>0?Math.sqrt(i*(n-i+1))*B(i-1,j):0;
  ck(Math.abs(E(i,j)+E(j,i)*((-1)**n))<1e-12);
 }
}
for(let L=3;L<=15;L++){
 const V=L**3,id=(x)=>(x[0]*L+x[1])*L+x[2],M=x=>(x%L+L)%L,
 pos=Array.from({length:V},(_,i)=>[Math.floor(i/L**2),Math.floor(i/L)%L,i%L]);
 const step=(x,a,t)=>x.map((y,i)=>i===a?M(y+t):y);
 const even=(x,a)=>x.every((v,j)=>j===a||v===0);
 const type=x=>x.every(v=>!v)?2:x.filter(v=>v!==0).length===1?1:0;
 const categories=[0,0,0];for(const x of pos){categories[type(x)]++;let n=0;for(let a=0;a<3;a++){n+=Number(even(x,a))+Number(even(step(x,a,-1),a));}ck(n===[0,2,6][type(x)]); }
 ck(categories[2]===1&&categories[1]===3*(L-1)&&categories[0]===V-3*L+2);
 for(let a=0;a<3;a++)for(let s=0;s<L;s++){
  const crossing=pos.filter(x=>x[a]===s);
  ck(crossing.length===L*L&&crossing.filter(x=>even(x,a)).length===1);
  ck(((-1)**(crossing.length-1))===(L%2?1:-1));
 }
 let trace=0n,dim=2n**BigInt(categories[0])*3n**BigInt(categories[1])*5n;
 for(const perm of perms)for(let mask=0;mask<8;mask++){
  const sign=[0,1,2].map(i=>mask&(1<<i)?-1:1);
  const action=x=>{const y=[];for(let i=0;i<3;i++)y[perm[i]]=M(sign[i]*x[i]);return y;};
  let oddReversal=0;
  for(const x of pos)for(let a=0;a<3;a++){
   const y=action(x),start=sign[a]===1?y:step(y,perm[a],-1);
   ck(even(x,a)===even(start,perm[a]));
   if(sign[a]===-1&&!even(x,a))oddReversal++;
  }
  ck(oddReversal===sign.filter(v=>v===-1).length*(V-L)&&oddReversal%2===0);
  const visited=new Uint8Array(V);let tr=1n;
  for(const x of pos){
   if(visited[id(x)])continue;
   let y=x;do{visited[id(y)]=1;ck(type(y)===type(x));y=action(y);}while(id(y)!==id(x));
   tr*=BigInt([2,3,5][type(x)]);
  }
  trace+=tr;
 }
 ck(trace%48n===0n&&trace>=dim);
}
console.log(checks);
