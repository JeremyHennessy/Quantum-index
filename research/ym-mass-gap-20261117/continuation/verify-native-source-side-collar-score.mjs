/* Exact periodic finite-transfer check for the source-side collar score bound. */
const N=12, Z0=[0n,1n];let checks=0,fixtures=0,rareWitness=0;
function a(ok,s){if(!ok)throw Error(s);checks++}
function gcd(a,b){a=a<0n?-a:a;while(b){let r=a%b;a=b;b=r}return a}
function Q(n,d=1n){if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),m=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),sq=x=>m(x,x);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1],le=(x,y)=>x[0]*y[1]<=y[0]*x[1],div=(x,d)=>Q(x[0],x[1]*d);
const bit=(x,i)=>(x>>((i+N)%N))&1;
function key(x,j){let z=0;for(let k=6+j;k<=N-j;k++)z=(z<<1)+bit(x,k);return z;}
function ep(x,j){return bit(x,-j)*2+bit(x,6+j)}
function sum(arr){return arr.reduce(add,Z0)}
for(let seed=1;seed<=27;seed++){
 const law=[];let Z=0n;const tab=Array.from({length:3},()=>new Map()),ends=Array.from({length:3},()=>new Map());
 function ins(t,z,W,F){let r=t.get(z)??[0n,0n];r[0]+=W;r[1]+=W*F;t.set(z,r)}
 for(let x=0;x<1<<N;x++){
  let W=1n;for(let i=0;i<N;i++){const u=bit(x,i),v=bit(x,i+1),g=(31*seed+17*i+7*i*seed)%13;W*=BigInt(1+(g+11*u+7*v+5*u*v)%9);}
  const F=BigInt(((3+seed)*bit(x,1)+(7+seed)*bit(x,3)+5*bit(x,2)*bit(x,5))%13-6);
  Z+=W;law.push([x,W,F]);for(let j=0;j<3;j++){ins(tab[j],key(x,j),W,F);ins(ends[j],ep(x,j),W,F)}
 }
 const H=(T,k)=>Q(T.get(k)[1],T.get(k)[0]);
 const B=tab.map(T=>div(sum([...T.values()].map(([W,F])=>Q(F*F,W))),Z));
 let paid=Z0,R=Z0;
 for(let j=1;j<=2;j++){
  let Bacc=Z0,plus=Z0, Ltot=Z0,S2=Z0,Ztail=0n;
  const G=new Map();
  for(const [x,W,F] of law){
   const k=key(x,j),u=H(tab[j],k),v=H(tab[j-1],key(x,j-1));
   a(eq(u,H(ends[j],ep(x,j))),"full exterior equals both endpoints");
   const A=[BigInt(2*bit(x,-j)+bit(x,1-j)-1),BigInt(2*bit(x,6+j)-bit(x,5+j))];
   const Y=A[0]*A[0]+A[1]*A[1];
   if(Y>2n)Ztail+=W*Y;
   let g=G.get(k)??{W:0n,Y:0n,L:Z0,A:[0n,0n],FA:[0n,0n],inc:[Z0,Z0]};
   g.W+=W;g.Y+=W*Y;g.L=add(g.L,m(Q(W),sq(sub(v,u))));
   for(let b=0;b<2;b++){g.A[b]+=W*A[b];g.FA[b]+=W*F*A[b];g.inc[b]=add(g.inc[b],m(Q(W*A[b]),sub(v,u)));}
   G.set(k,g);
  }
  for(const [k,g] of G){
   const U=H(tab[j],k),L=div(g.L,g.W),Y=Q(g.Y,g.W);
   const cs=g.FA.map((FA,b)=>sub(Q(FA,g.W),m(U,Q(g.A[b],g.W))));
   for(let b=0;b<2;b++)a(eq(cs[b],div(g.inc[b],g.W)),"exact source-side martingale covariance");
   const cs2=sum(cs.map(sq));a(le(cs2,m(L,Y)),"weighted conditional Cauchy");
   Bacc=add(Bacc,m(Q(g.W),cs2));plus=add(plus,m(Q(g.W),m(L,Y)));Ltot=add(Ltot,g.L);
  }
  const D=div(Ltot,Z);a(eq(D,sub(B[j-1],B[j])),"tower debit equality");
  a(le(div(Bacc,Z),div(plus,Z)),"global source-side score");
  a(le(div(plus,Z),add(m(Q(2n),D),Q(36n*Ztail,Z))),"fixed threshold tail");
  if(Ztail>0n)rareWitness++;
  paid=add(paid,D);R=add(R,div(Bacc,Z));
 }
 a(eq(paid,sub(B[0],B[2])),"telescoping, not static norm collapse");a(le(R,m(Q(8n),paid)),"bounded finite-model force budget");
 fixtures++;
}
console.log(JSON.stringify({checks,fixtures,nonemptyRareTails:rareWitness,sites:N,arithmetic:"exact bigint",nativeSimulation:false}));
