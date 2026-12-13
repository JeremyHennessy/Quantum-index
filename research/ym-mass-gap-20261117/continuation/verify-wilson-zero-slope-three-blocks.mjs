// Direct original zero-slope graph and exact second-order rational matrices.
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


const o=(()=>{
const labels=(j,k,l)=>j>=0&&k>=0&&l>=Math.abs(j-k)&&l<=j+k&&(j+k+l)%2===0;
const E=([j,k,l])=>3*j*(j+2)+3*k*(k+2)+l*(l+2);
const key=t=>t.join(",");
function moves(t){
 const out=[];
 for(let f=0;f<2;f++) {
  const j=t[f],k=t[1-f],l=t[2],J=(j+k+l)/2,A=J-k,B=J-j,C=J-l;
  for(const [d,e,N] of [[1,1,(A+1)*(J+2)],[1,-1,B*(C+1)],[-1,1,C*(B+1)],[-1,-1,A*(J+1)]]){
   const y=t.slice();y[f]+=d;y[2]+=e;
   if(N===0||!labels(...y))continue;
   const den=4*(j+1)*(l+1)*(y[f]+1)*(y[2]+1);
   out.push([y,-N/Math.sqrt(den),N,den]);
  }
 }
 return out;
}
function shells(max){
 const M=new Map();
 for(let j=0;j<=max;j++)for(let k=0;k<=max;k++)for(let l=Math.abs(j-k);l<=j+k;l+=2){
  const a=[j,k,l],v=E(a);if(v>3*max*(max+2))continue;
  if(!M.has(v))M.set(v,[]);M.get(v).push(a);
 }
 return M;
}
function get(e,p){
 const index=new Map(p.map((t,i)=>[key(t),i])),n=p.length;
 const az=()=>Array.from({length:n},()=>Array(n).fill(0));
 const W=az(),B=az(),T=az();for(let i=0;i<n;i++)for(const [u,a] of moves(p[i])){
  let r=E(u)-e;if(!r)continue;
  for(const [v,b] of moves(u)){
   const j=index.get(key(v));
   if(j!==undefined){W[i][j]+=a*b/r;B[i][j]+=a*b/(r*r);}
   const s=E(v)-e;if(!s)continue;
   for(const [w,c] of moves(v)){
    const t=E(w)-e;if(!t)continue;
    for(const [z,d] of moves(w)){
     const j=index.get(key(z));if(j!==undefined)T[i][j]+=a*b*c*d/(r*s*t);
    }
   }
  }
 }
 return {W,B,T};
}
const mat=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0)));
function evens(p,A){const os=[];for(let i=0;i<p.length;i++){const [j,k,l]=p[i];if(j>k)continue;if(j===k)os.push([i]);else os.push([i,p.findIndex(t=>key(t)===key([k,j,l]))]);}
return os.map(x=>os.map(y=>x.reduce((a,i)=>a+y.reduce((b,j)=>b+A[i][j],0),0)/Math.sqrt(x.length*y.length)));
}

function monomers(e,p){return p.filter(t=>moves(t).every(([u])=>E(u)!==e));}
function canon([j,k,l]){return j<=k?[j,k,l]:[k,j,l];}
function graph(e,p){
 const M=monomers(e,p),N=new Map(M.filter(t=>t[0]<=t[1]).map(t=>[key(t),new Set()]));
 const valid=new Set(M.map(key));
 let paths=0;
 for(const t of M)if(t[0]<=t[1])for(const [a] of moves(t))if(E(a)!==e)for(const [z] of moves(a))if(E(z)===e&&valid.has(key(z))){
   paths++;const x=key(t),y=key(canon(z));if(x===y)continue;
   N.get(x).add(y);N.get(y).add(x);
 }
 const comps=[];const seen=new Set();
 for(const [x] of N)if(!seen.has(x)){
  const a=[x];seen.add(x);for(let i=0;i<a.length;i++)for(const q of N.get(a[i]))if(!seen.has(q)){seen.add(q);a.push(q);}
  comps.push(a);
 }
 return {M,comps,paths};
}
const counts={};let shellsN=0,total=0,paths=0,tri=null,rays=[];
for(const [e,p] of [...shells(58)].sort((a,b)=>a[0]-b[0])){
 const q=graph(e,p);shellsN++;total+=q.M.length;paths+=q.paths;
 for(const c of q.comps){counts[c.length]=(counts[c.length]||0)+1;
 if(c.length>3)throw Error(JSON.stringify([e,c]));
 if(c.length===3&&!tri)tri={e,c};}
 if([138,504,666,3192].includes(e))rays.push({e,clusters:q.comps.filter(x=>x.length>1),pcount:p.length,mon:q.M.length,t:e===504?evens(q.M,get(e,q.M).W):null});
}

const D=([j,k,l])=>BigInt(j+1)*BigInt(k+1)*BigInt(l+1);
const sc=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
const ns=(t,u,N)=>BigInt(N)*(t[0]===u[0]?BigInt(t[0]+1):BigInt(t[1]+1));
let wigner=0;
function Wrow(t,u){
 let out=F(0);
 for(const [v,z,A] of moves(t)){
  const h=E(v)-E(t);if(!h)continue;
  for(const [w,b,B] of moves(v)){
   if(key(w)!==key(u))continue;
   const ratio=F(ns(t,v,A)*ns(v,w,B),4n*D(t)*D(v)*BigInt(h));
   out=add(out,ratio);
   if(E(t)===468||E(t)===504){
    const g=(a,b)=>{
      const f=a[0]===b[0]?1:0,j=a[f],l=a[2],k=a[1-f];
      return -(vc([j,l,k],[b[f],b[2],k],[0,1])**2)*Math.sqrt((j+1)*(l+1)/((b[f]+1)*(b[2]+1)));
    };
    ck(Math.abs(Number(ratio[0])/Number(ratio[1])-g(t,v)*g(v,w)/h*Math.sqrt(Number(D(w))/Number(D(t))))<5e-12,"independent signed Wigner product");
    wigner++;
   }
  }
 }
 return out;
}
function reflect([a,b,c]){return [b,a,c];}
function even(e,points){
 const R=points.map(t=>points.map(u=>add(Wrow(t,u),u[0]===u[1]?F(0):Wrow(t,reflect(u)))));
 return R;
}
const e468=tri.c.map(k=>k.split(",").map(Number)),e504=monomers(504,shells(58).get(504)).filter(t=>t[0]<=t[1]);
const A=even(468,e468),B=even(504,e504);
ck(A[0][1][0]!==0n&&A[1][2][0]!==0n&&A[0][2][0]===0n,"actual three-vertex block realized");
ck(B.every((r,i)=>r.every((x,j)=>i===j||x[0]===0n))&&new Set(B.map((r,i)=>rat(r[i]))).size===3,"mixed monomers have distinct slopes in the actual shell");

return {shellsN,total,paths,counts,tri,e468,e504,A:A.map(r=>r.map(rat)),B:B.map(r=>r.map(rat)),wigner};
})();
if(o.total!==28271||o.paths!==115492||o.wigner!==50||o.counts[3]!==13||o.A[0][1]!=="-1/20"||o.A[1][0]!=="-1/32"||o.A[1][2]!=="1/178112"||o.A[2][1]!=="1/253000"||o.B.map((r,i)=>r[i]).join()!=="-1/7140,-17207/68745600,-1/81600")throw Error('unexpected exact monomer evidence');
console.log(JSON.stringify(o));
