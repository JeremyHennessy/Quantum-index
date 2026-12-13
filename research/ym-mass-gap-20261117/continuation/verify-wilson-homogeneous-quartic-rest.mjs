const ck=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
function F(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const diff=(a,b)=>add(a,[-b[0],b[1]]),rat=a=>a.map(String).join("/");
const C=n=>n*(n+2),kin=([j,k,l])=>3*C(j)+3*C(k)+C(l);
const allowed=([j,k,l])=>Math.min(j,k,l)>=0&&Math.abs(j-k)<=l&&l<=j+k&&(j+k+l)%2===0;


const f=n=>{let p=1;for(let i=2;i<=n;i++)p*=i;return p;};
const sign=n=>n%2?-1:1;
const good=(a,b,c)=>(a+b+c)%2===0&&Math.abs(a-b)<=c&&c<=a+b;
const W=(a,b,c,x,y,z)=>{
 if(!good(a,b,c)||x+y+z||Math.abs(x)>a||Math.abs(y)>b||Math.abs(z)>c)return 0;
 const [A,B,C,X,Y,Z]=[a,b,c,x,y,z].map(i=>i/2);
 let u=0;
 for(let k=0;k<=Math.min(A+B-C,A-X,B+Y);k++){
  if(C-B+X+k<0||C-A-Y+k<0)continue;
  u+=sign(k)/(f(k)*f(A+B-C-k)*f(A-X-k)*f(B+Y-k)*f(C-B+X+k)*f(C-A-Y+k));
 }
 return sign(A-B-Z)*u*Math.sqrt(f(A+B-C)*f(A-B+C)*f(-A+B+C)/f(A+B+C+1)*f(A+X)*f(A-X)*f(B+Y)*f(B-Y)*f(C+Z)*f(C-Z));
};
const cg=(n,i,m,w,v)=>{let j=i+w;return sign((n-1+j)/2)*Math.sqrt(m+1)*W(n,1,m,i,w,-j);};
const memo=new Map();
function vc(ns,ms,w){
 const key=[...ns,...ms,...w].join();if(memo.has(key))return memo.get(key);
 let r=0;
 for(let a=-ns[0];a<=ns[0];a+=2)for(let b=-ns[1];b<=ns[1];b+=2){
 const x=[a,b,-a-b];const q=W(...ns,...x);if(!q)continue;
 for(let i of [-1,1]){
 const y=[...x],z=[0,0,0];z[w[0]]=i;z[w[1]]=-i;y[w[0]]+=i;y[w[1]]-=i;
 r+=q*W(...ms,...y)*W(...w.map(()=>1),0,...w.map(k=>z[k]),0)*cg(ns[w[0]],x[w[0]],ms[w[0]],i)*cg(ns[w[1]],x[w[1]],ms[w[1]],-i);
 }}
 memo.set(key,r);return r;
}

const shell=[];
for(let j=0;j<=9;j++)for(let k=0;k<=9;k++)for(let l=0;l<=9;l++)if(allowed([j,k,l])&&kin([j,k,l])===96)shell.push([j,k,l]);
ck(JSON.stringify(shell)==="[[0,4,4],[1,4,3],[4,0,4],[4,1,3]]","full true scalar-Casimir shell");
let channels=0;
function debit(old){
 let x=F(0);const rows=[];
 for(let face of [0,1])for(let dn of [-1,1])for(let dm of [-1,1]){
  const next=old.slice();next[face]+=dn;next[2]+=dm;if(!allowed(next))continue;
  const [j,l,k]=[old[face],old[2],old[1-face]],J=(j+l+k)/2;
  const a=J-k,b=J-j,c=J-l,j1=next[face],l1=next[2];
  const num=dn===1?(dm===1?(a+1)*(J+2):b*(c+1)):(dm===1?c*(b+1):a*(J+1));
  const q=F(num*num,4*(j+1)*(l+1)*(j1+1)*(l1+1)),val=Number(q[0])/Number(q[1]);
  const vv=vc([j,l,k],[j1,l1,k],[0,1]);
  ck(Math.abs(val-vv**4*(j+1)*(l+1)/((j1+1)*(l1+1)))<1e-12,"independent normalized Wigner square");
  const gap=kin(next)-96;
  if(gap)x=add(x,F(q[0],q[1]*BigInt(gap)));
  rows.push([face,next,gap,rat(q)]);
  channels++;
 }
 return {x,rows};
}
const A=debit(shell[0]),B=debit(shell[1]),refA=debit(shell[2]),refB=debit(shell[3]),d=diff(B.x,A.x);
ck(rat(refA.x)===rat(A.x)&&rat(refB.x)===rat(B.x),"reflection identical");
ck(Math.abs(Number(d[0])/Number(d[1])-.011298807401748578)<2e-15,"signed virtual difference");
console.log(JSON.stringify({shell,channels,first:rat(A.x),second:rat(B.x),difference:rat(d),departures:[A.rows,B.rows]}));
