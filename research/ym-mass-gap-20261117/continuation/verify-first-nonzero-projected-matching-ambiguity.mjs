import assert from 'node:assert/strict';
const F=n=>{let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a};
const C=(n,k)=>F(n)/(F(k)*F(n-k));
const put=(m,k,c)=>m.set(k,(m.get(k)||0n)+c);
const sgn=k=>k%2?-1n:1n;
const unpack=k=>k.split(',').map(Number);
function wg(A,B) {
 const M=new Map();
 for(const [i,x] of A)for(const [j,y] of B) {
  const a=unpack(i), b=unpack(j), both=a.concat(b);
  if(new Set(both).size!==both.length)continue;
  let sign=1n;for(const i of a)for(const j of b)if(i>j)sign=-sign;
  put(M,both.sort((a,b)=>a-b).join(','),sign*x*y);
 }
 return new Map([...M].filter(([_,v])=>v!==0n));
}
function act(m,n,down) {
 const out=new Map();
 for(const [s,v] of m) {
  const a=unpack(s);
  for(let i=0;i<a.length;i++){
   const k=a[i], newval=k+(down?1:-1);
   if(newval<0||newval>n||a.includes(newval))continue;
   const b=a.slice();b[i]=newval;
   put(out,b.join(','), BigInt(down?n-k:k)*v);
  }
 }
 return new Map([...out].filter(([_,v])=>v!==0n));
}
function highest(n,j){
 const a=new Map();const r=n-j;assert.equal(r%2,1);
 for(let i=0;i<r-i;i++)a.set([i,r-i].join(','),sgn(i)*C(r,i));
 assert.equal(act(a,n,false).size,0);
 return a;
}
function ladder(n,j){
 const a=[highest(n,j)];
 for(let i=1;i<=2*j;i++)a.push(act(a.at(-1),n,true));
 assert.equal(act(a.at(-1),n,true).size,0);
 return a.map((m,i)=>new Map([...m].map(([k,v])=>[k,F(2*j-i)*v])));
}
const spins=[3,5,7];
function coeffs(){
 const c=new Map();
 for(let u=0;u<=1;u++)for(let v=0;v<=5;v++)for(let w=0;w<=9;w++){
  const a=u+v,b=1-u+w,k=14-v-w;
  put(c,[a,b,k].join(','),sgn(u+v+w)*C(1,u)*C(5,v)*C(9,w));
 }
 return [...c].filter(([_,v])=>v);
}
const result=[];
for(const n of [8,10,12,14,16,18,20,22,24,26,28,30,32,34,40]){
 const [a,b,c]=spins.map(j=>ladder(n,j));
 const out=new Map();
 for(const [t,z] of coeffs()){
   const [i,j,k]=unpack(t);
   for(const [p,v]of wg(wg(a[i],b[j]),c[k]))put(out,p,v*z);
 }
 const nz=[...out].filter(([_,v])=>v!==0n);
 assert.equal(act(new Map(nz),n,false).size,0);
 assert.equal(act(new Map(nz),n,true).size,0);
 const witness=nz[0];
 result.push([n,nz.length,witness?.[0],witness?.[1].toString()]);
}
const fall=(n,k)=>{let a=1n;for(let i=0;i<k;i++)a*=BigInt(n-i);return a};
const coeffMap=new Map(coeffs());
const perm=(a)=>a.length?a.flatMap((j,i)=>perm(a.filter((_,k)=>k!==i)).map(r=>[j,...r])):[[]];
const S3=perm([0,1,2]), lows=[0,1,14], ds=[7,5,3];
function lowHigh(n,j,l,d){
 const i=j+l-d;
 if(i<0||i>2*j)return 0n;
 let out=0n;
 for(let s=0;s<=Math.min(i,l);s++){
  out+=sgn(l-s)*C(i,s)*fall(n-l+s,s)*fall(j+l-s,i-s)*C(n-j,l-s);
 }
 return F(2*j-i)*out;
}
function witness(n){
 let ans=0n;
 for(const p of S3)for(const q of S3){
  const indexes=spins.map((j,i)=>j+lows[p[i]]-ds[q[i]]);
  const k=coeffMap.get(indexes.join(','))||0n;if(!k)continue;
  const order=p.flatMap((v,i)=>[v,3+q[i]]);
  let inv=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)inv+=Number(order[i]>order[j]);
  ans+=sgn(inv)*k*spins.reduce((r,j,i)=>r*lowHigh(n,j,lows[p[i]],ds[q[i]]),1n);
 }
 return ans;
}
assert.equal(witness(40).toString(),result.at(-1)[3]);
let a=Array.from({length:17},(_,i)=>witness(36+2*i));
const dif=[];
while(a.length){
 dif.push(a[0]);a=a.slice(1).map((z,i)=>z-a[i]);
}
for(let k=0;k<=8;k++)assert.equal(dif[k]>0n,true);
for(let k=9;k<=15;k++)assert.equal(dif[k],0n);
console.log({result,dif:dif.map(String)});
