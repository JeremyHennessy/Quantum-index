// Exact full shell/edge enumeration plus independent Wigner amplitudes; no cutoff is used in the theorem.
const fac=n=>{let p=1;for(let i=2;i<=n;i++)p*=i;return p;};
const sign=n=>n%2?-1:1;
const good=(a,b,c)=>(a+b+c)%2===0&&Math.abs(a-b)<=c&&c<=a+b;
const W=(a,b,c,x,y,z)=>{
 if(!good(a,b,c)||x+y+z||Math.abs(x)>a||Math.abs(y)>b||Math.abs(z)>c)return 0;
 const [A,B,C,X,Y,Z]=[a,b,c,x,y,z].map(i=>i/2);
 let u=0;
 for(let k=0;k<=Math.min(A+B-C,A-X,B+Y);k++){
  if(C-B+X+k<0||C-A-Y+k<0)continue;
  u+=sign(k)/(fac(k)*fac(A+B-C-k)*fac(A-X-k)*fac(B+Y-k)*fac(C-B+X+k)*fac(C-A-Y+k));
 }
 return sign(A-B-Z)*u*Math.sqrt(fac(A+B-C)*fac(A-B+C)*fac(-A+B+C)/fac(A+B+C+1)*fac(A+X)*fac(A-X)*fac(B+Y)*fac(B-Y)*fac(C+Z)*fac(C-Z));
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


const results=(()=>{
const N=24000, E=([a,b,c])=>3*a*(a+2)+3*b*(b+2)+c*(c+2);
const yes=([a,b,c])=>a>=0&&b>=0&&c>=Math.abs(a-b)&&c<=a+b&&((a+b+c)&1)===0;
const key=t=>t.join(",");
const Q=new Map();
for(let a=0;3*a*(a+2)<=N;a++)for(let b=0;3*a*(a+2)+3*b*(b+2)<=N;b++)for(let c=Math.abs(a-b);c<=a+b;c+=2){
 const t=[a,b,c],e=E(t);if(e>N)break;
 if(!Q.has(e))Q.set(e,[]);Q.get(e).push(t);
}
let oldShell=false,two,zeros,checked=0,levels=0,edges=0,wigCount=0,minimum=null;
for(const [e,S] of [...Q].sort((a,b)=>a[0]-b[0])){
 let map=new Map(S.map(t=>[key(t),t])),nbr=new Map(S.map(t=>[key(t),[]]));
 for(const t of S)for(let f=0;f<2;f++)for(const a of [-1,1])for(const c of [-1,1]){
  let z=t.slice();z[f]+=a;z[2]+=c;if(!map.has(key(z)))continue;
  const j=Math.min(t[f],z[f]),k=t[1-f];if(a+c!==0||Math.max(t[2],z[2])!==3*j+4)throw Error("wrong elementary root");
  nbr.get(key(t)).push({z,j,k,f});
 }
 if([...nbr.values()].some(x=>x.length>1))throw Error('not a disjoint matching');
 const r=new Map(), dims=[];
 for(const t of S)for(const a of nbr.get(key(t))){
  if(key(t)>key(a.z))continue;edges++;
  const u=2*a.j+3,v=a.k+1;
  if(3*(u*u+v*v-2)!==e||v<=u||v>=2*u||!(u%2&&v%2))throw Error("dimer arithmetic");
  const k=u+","+v;r.set(k,(r.get(k)||0)+1);
  const num=BigInt(v*v-u*u),den=4n*BigInt(u*u-1)*BigInt(9*u*u-1);
  
  const j=a.j,l=3*j+4,radius=(a.k-(2*j+4))/2,fn=BigInt((2*j+4+radius)*(radius+1));
  const fd=4n*BigInt(j+1)*BigInt(l+1)*BigInt(j+2)*BigInt(l);
  if(fn*fn*den!==num*num*fd)throw Error("genuine normalized recoupling vs arithmetic");
  if(num*num*4n*BigInt(u*u+v*v)<den)throw Error("zero spacing");
  if(j<=3){
   const a0=vc([j,l,a.k],[j+1,l-1,a.k],[0,1])**2*Math.sqrt((j+1)*(l+1)/((j+2)*l));
   if(Math.abs(a0-Math.sqrt(Number(num*num)/Number(den)))>5e-12)throw Error("independent Wigner coefficient");
   wigCount++;
  }
 }
 if([...r.values()].some(x=>x!==2))throw Error("reflection orbits");
 const widths=[...r].map(([s])=>s.split(",").map(Number)).sort((a,b)=>a[0]-b[0]);
 const ws=([u,v])=>{const n=BigInt(v*v-u*u);return [n*n,4n*BigInt(u*u-1)*BigInt(9*u*u-1)];};
 for(let k=1;k<widths.length;k++){
  const [a,b]=ws(widths[k-1]),[c,d]=ws(widths[k]), g=4n*BigInt((e+6)/3);
  const T=(a*d+c*b)*g-b*d;
  if(a*d<=b*c||T<0n||T*T<4n*a*c*b*d*g*g)throw Error('positive spacing');
  minimum=Math.min(minimum??Infinity,(Math.sqrt(Number(a)/Number(b))-Math.sqrt(Number(c)/Number(d)))*2*Math.sqrt((e+6)/3));levels++;
 }
 if(e===96)oldShell=widths.length===1&&widths[0][0]===3&&widths[0][1]===5;
 if(!two&&widths.length>1)two={e,widths};
 const sing=S.filter(t=>!nbr.get(key(t)).length&&t[0]<t[1]);
 if(!zeros&&widths.length&&sing.some(t=>t[2]%2===0)&&sing.some(t=>t[2]%2===1))zeros={e,monomers:sing,widths};
 checked++;
}
for(const odd of [1,3,5,101]){const pairs=[[15*odd,29*odd],[21*odd,25*odd]];if(pairs[0][0]**2+pairs[0][1]**2!==pairs[1][0]**2+pairs[1][1]**2||pairs.some(([u,v])=>u>=v||v>=2*u))throw Error('infinite two-orbit ray');}
return {oldShell,wigCount,checked,triples:[...Q.values()].reduce((u,x)=>u+x.length,0),edges,levels,minimum,two,zeros};
})();
if(!results.oldShell||results.edges!==612||results.levels!==19||results.two.e!==3192||results.zeros.e!==504)throw Error('unexpected direct shell evidence');
console.log(JSON.stringify(results));
