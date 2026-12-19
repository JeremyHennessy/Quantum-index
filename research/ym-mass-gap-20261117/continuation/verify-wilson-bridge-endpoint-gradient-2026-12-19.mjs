const requireEqual=(a,b)=>{if(a!==b)throw Error(`${a} != ${b}`);checks++};
let checks=0;
const H=[[1n,1n,1n,1n],[1n,-1n,1n,-1n],[1n,1n,-1n,-1n],[1n,-1n,-1n,1n]];
const I=[0,1,2,3], zeros=()=>I.map(()=>I.map(()=>0n));
const kernel=A=>I.map(i=>I.map(j=>I.reduce((s,a)=>s+I.reduce((t,b)=>t+H[i][a]*A[a][b]*H[j][b],0n),0n)));
const test=A=>{
  const F=kernel(A), m=F.map(row=>row.reduce((s,x)=>s+x,0n));
  let tri=0n,res=0n;
  for(const i of I)for(const j of I){
    requireEqual(F[i][j],-F[j][i]);
    res+=(4n*F[i][j]-m[i]+m[j])**2n;
    for(const k of I)tri+=(F[i][j]+F[j][k]+F[k][i])**2n;
  }
  requireEqual(4n*tri,3n*res);
  return res;
};
for(let seed=1;seed<=16;seed++)for(let k=1;k<=5;k++){
 const r=[12n,BigInt(1+seed%4),BigInt(2+seed%3),BigInt(1+seed%2)];
 const J=I.map(a=>I.map(b=>BigInt(1+(seed*(a+b+1)+(a-b)**2)%13)));
 const G=zeros();
 for(const a of I.slice(1)){
  G[a][0]=J[a][0]*r[a]**BigInt(k)*(r[0]**BigInt(k)-r[a]**BigInt(k))**3n;
  G[0][a]=-G[a][0];
 }
 requireEqual(test(G),0n);
 for(const excess of [0,1,5,10]){
  const d=5*k+excess;
  const C=I.map(a=>I.map(b=>[1n,-3n,3n,-1n].reduce((s,c,j)=>{
    const v=BigInt((j+1)*k), w=BigInt(d)-v;
    return s+c*J[a][b]*(r[a]**v*r[b]**w-r[a]**w*r[b]**v);
  },0n)));
  const Q=zeros(), den=r[0]**BigInt(d-4*k);
  const tail=r.map(x=>x**BigInt(d-4*k));
  for(const a of I)for(const b of I){
    const z=(r[b]**BigInt(k)-r[a]**BigInt(k))**3n;
    requireEqual(C[a][b],J[a][b]*z*(r[a]**BigInt(k)*tail[b]+r[b]**BigInt(k)*tail[a]));
    Q[a][b]=C[a][b]-den*G[a][b];
  }
  requireEqual(test(C),test(Q));
  const norm=A=>A.flat().reduce((s,x)=>s+x*x,0n);
  requireEqual(norm(Q)<=256n*norm(J)*r[0]**BigInt(8*k)*4n**BigInt(2*(d-4*k)),true);
 }
}
console.log(`${checks} exact integer assertions`);
