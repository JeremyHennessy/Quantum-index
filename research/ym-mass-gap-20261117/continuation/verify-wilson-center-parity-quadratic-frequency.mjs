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


const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const D=([j,k,l])=>(j+1)*(k+1)*(l+1);
const key=t=>t.join(),e=138,A=[1,5,4],B=[3,3,6],bar=[5,1,4];
const shell=[];
for(let j=0;3*C(j)<=e;j++)for(let k=0;3*C(j)+3*C(k)<=e;k++)for(let l=Math.abs(j-k);l<=j+k;l+=2)if(kin([j,k,l])===e)shell.push([j,k,l]);
ck(JSON.stringify(shell)==="[[1,5,4],[3,3,6],[5,1,4]]","whole kinetic shell");
const checked=new Set();
function nbs(u){
 const out=[];
 for(const f of [0,1])for(const d of [-1,1])for(const h of [-1,1]){
  const v=u.slice();v[f]+=d;v[2]+=h;if(!allowed(v))continue;
  const [j,l,k]=[u[f],u[2],u[1-f]],J=(j+l+k)/2,a=J-k,b=J-j,c=J-l;
  const N=d===1?(h===1?(a+1)*(J+2):b*(c+1)):(h===1?c*(b+1):a*(J+1));
  const t=F(-N*(k+1),2),dec=Number(t[0])/Number(t[1])/Math.sqrt(D(u)*D(v));
  const amp=-(vc([j,l,k],[v[f],v[2],k],[0,1])**2)*Math.sqrt((j+1)*(l+1)/((v[f]+1)*(v[2]+1)));
  ck(Math.abs(dec-amp)<5e-12,"positive endpoint-square sign and independent Wigner amplitude");
  checked.add(key(u)+"->"+key(v));
  out.push([v,t,f]);
 }return out;
}
function paths(u,v,count,power=1){
 let out=[];
 function go(t,c,path,rs,remaining){
  for(const [w,wt,f] of nbs(t)){
   const x=mul(c,wt),r=kin(w)-e;
   if(remaining===1){
    if(key(w)===key(v))out.push({labels:path,value:rat(x),deltas:rs,x});
   }else if(r)go(w,mul(x,F(1,BigInt(D(w))*BigInt(r)**BigInt(power))),path.concat([w]),rs.concat(r),remaining-1);
  }
 }
 go(u,F(1),[],[],count);
 const total=out.reduce((a,b)=>add(a,b.x),F(0)),neg=out.filter(x=>x.x[0]<0n).length;
 return {out,total,neg};
}
const w=t=>mul(paths(t,t,2).total,F(1,D(t))),wa=w(A),wb=w(B),wr=w(bar);
ck(eq(wa,wr),"reflection");
ck(paths(A,B,2).out.length===0&&paths(A,bar,2).out.length===0,"W and W2 exactly diagonal");
const p=paths(A,B,4),pr=paths(bar,B,4);
ck(p.out.length===pr.out.length&&eq(p.total,pr.total)&&p.total[0]!==0n&&p.neg>0,"signed four-step route survives");
const splitting=diff(wa,wb);

function fold(start,stop,depth){
 let m=new Map([[key(start),[start,F(1)]]]);
 for(let step=1;step<=depth;step++){
  const next=new Map();for(const [a,x] of m.values())for(const [b,y] of nbs(a)){
   const d=kin(b)-e;if(step<depth&&!d)continue;
   let w=mul(x,y);if(step<depth)w=mul(w,F(1,BigInt(d)*BigInt(D(b))));
   const k=key(b);next.set(k,[b,add(next.get(k)?.[1]||F(0),w)]);
  }m=next;
 }return m.get(key(stop))?.[1]||F(0);
}
ck(eq(fold(A,B,4),F(31,220540320))&&eq(fold(B,A,4),F(31,220540320))&&eq(fold(A,A,2),F(wa[0]*BigInt(D(A)),wa[1])),"independent folded signed Schur recurrence");
ck(eq(wa,F(1142,15015))&&eq(wb,F(-4,2499))&&eq(splitting,F(138758,1786785)),"exact signed second order");
let checkedHeat=0;for(let j=0;j<31;j++)for(let k=0;k<31;k++)for(let l=Math.abs(j-k);l<=j+k;l+=2){
 if(kin([j,k,l])%4===2){ck(j%2===1&&k%2===1&&l%2===0,"entire hot shell center grade");checkedHeat++;}
}

console.log(JSON.stringify({shell,checkedHeat,channels:checked.size,wA:rat(wa),wB:rat(wb),splitting:rat(splitting),scaledT:rat(p.total),pathCount:p.out.length,negative:p.neg,paths:p.out.map(({x,...r})=>r)}));
