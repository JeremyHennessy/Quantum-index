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

function mul(a,b){return F(a[0]*b[0],a[1]*b[1]);}
function div(a,b){return F(a[0]*b[1],a[1]*b[0]);}
const neg=a=>[-a[0],a[1]],summ=a=>a.reduce(add,F(0));
function det(A){return A.length===1?A[0][0]:summ(A[0].map((x,i)=>mul(i%2?neg(x):x,det(A.slice(1).map(r=>r.filter((_,j)=>i!==j))))));}
function ch(A){const n=A.length,trace=summ(A.map((r,i)=>r[i]));if(n===1)return [neg(trace),F(1)];
 const d=det(A);if(n===2)return [d,neg(trace),F(1)];
 const b=summ([0,1,2].map(i=>det(A.filter((_,j)=>i!==j).map(r=>r.filter((_,j)=>i!==j)))));return [neg(d),b,neg(trace),F(1)];
}
const p=65521,M=x=>{const y=x%p;return y<0?y+p:y;},P=BigInt(p);
function iv(a){let z=1;for(let i=p-2;i;i>>=1,a=a*a%p)if(i&1)z=z*a%p;return z;}
function modpoly(a){return a.map(([a,b])=>{const y=Number(b%P);if(!y)throw Error("bad chosen prime");return M(Number(a%P)*iv(y));});}
function gd(a,b,mod){a=a.slice();b=b.slice();const z=x=>mod?x===0:x[0]===0n;
 const trim=x=>{while(x.length&&z(x.at(-1)))x.pop();return x;};
 trim(a);trim(b);while(b.length){const k=b.at(-1),r=mod?iv(k):div(F(1),k);
  while(a.length>=b.length){const d=a.length-b.length,t=mod?a.at(-1)*r%p:mul(a.at(-1),r);
   for(let j=0;j<b.length;j++)a[j+d]=mod?M(a[j+d]-t*b[j]):diff(a[j+d],mul(t,b[j]));
   trim(a);
  }[a,b]=[b,a];
 }
 return a.length?a.map(x=>mod?x*iv(a.at(-1))%p:div(x,a.at(-1))):[];
}
function derived(a){return a.slice(1).map((x,i)=>mul(x,F(i+1)));}
function matches(max){
 const found=[],shape={},pairTests={linear:0,modular:0,exact:0},empty=[];let total=0,repeatInside=0;
 for(const [e,shell] of [...shells(max)].sort((a,b)=>a[0]-b[0])){
  const {comps}=graph(e,shell);for(const parity of [1,-1]){
   const parts=comps.map(c=>c.map(t=>t.split(",").map(Number)).filter(t=>parity>0||t[0]!==t[1])).filter(c=>c.length);
   const pol=[];
   for(const c of parts){
    const A=c.map(t=>c.map(u=>add(Wrow(t,u),u[0]===u[1]?F(0):mul(F(parity),Wrow(t,reflect(u))))));
    const a=ch(A),am=modpoly(a);pol.push({c,A,a,am});shape[a.length-1]=(shape[a.length-1]||0)+1;total+=c.length;
    if(a.length>2){const d=derived(a);if(gd(am,modpoly(d),true).length>1){const g=gd(a,d,false);if(g.length>1){repeatInside++;found.push({e,parity,c,type:"within",g:g.map(rat)});}}}
   }
   for(let i=0;i<pol.length;i++)for(let j=0;j<i;j++){
    const a=pol[i],b=pol[j];if(a.a.length===2&&b.a.length===2){
     pairTests.linear++;if(rat(a.a[0])!==rat(b.a[0]))continue;
    }else{pairTests.modular++;if(gd(a.am,b.am,true).length<2)continue;}
    pairTests.exact++;const g=gd(a.a,b.a,false);
    if(g.length>1)found.push({e,parity,type:"across",A:a.c,B:b.c,g:g.map(rat),matA:a.A.map(r=>r.map(rat)),matB:b.A.map(r=>r.map(rat))});
   }
  }
 }
 return {max,found,shape,total,repeatInside,pairTests};
}
const key2=a=>a.map(rat);const getShell=e=>shells(25).get(e);
function hop(t,[v,a,N]){return F(-ns(t,v,N),2n*D(t));}
function thirdRow(t,u){const E0=E(t);let f=F(0),n=0;const paths=[];
 for(const h of moves(t)){const a=h[0],da=E(a)-E0;if(!da)continue;
   for(const i of moves(a)){const b=i[0],db=E(b)-E0;if(!db)continue;
     for(const j of moves(b)){if(key(j[0])!==key(u))continue;
       const v=div(mul(mul(hop(t,h),hop(a,i)),hop(b,j)),F(da*db));f=add(f,v);n++;paths.push([a,b,rat(v)]);
     }
   }
 }
return {f,n,paths};}
function correction(t,u,p){let f=F(0);const paths=[];
 for(const a of p)for(const h of moves(a))if(E(h[0])===E(a)){
  const b=h[0],v=div(mul(Wrow(t,a),Wrow(b,u)),hop(b,moves(b).find(k=>key(k[0])===key(a))));
  if(v[0])paths.push([a,b,rat(v)]);f=add(f,v);
 }
 return {f,paths};}
function thirdEven(p,t,u){const a=thirdRow(t,u),b=thirdRow(t,reflect(u)),c=correction(t,u,p),d=correction(t,reflect(u),p);const z=u[0]===u[1]?diff(a.f,c.f):diff(add(a.f,b.f),add(c.f,d.f));return {z:rat(z),a:a.paths,b:b.paths,c:c.paths,d:d.paths};}

const e=504,p0=getShell(e),poi=monomers(e,p0).filter(t=>t[0]<=t[1]),[m0,m1]=poi;
const f=thirdEven(p0,m0,m1),r=thirdEven(p0,m1,m0);
const z=diff(Wrow(m0,m0),Wrow(m1,m1));
function vv(a,b){const k=a[0]===b[0]?1:0,j=a[k],l=a[2],s=a[1-k];return -(vc([j,l,s],[b[k],b[2],s],[0,1])**2)*Math.sqrt((j+1)*(l+1)/((b[k]+1)*(b[2]+1)));}
let num=0,wchecks=0;for(const [a,b,q] of f.a){
 const v=vv(m0,a)*vv(a,b)*vv(b,m1)/((E(a)-e)*(E(b)-e))*Math.sqrt(Number(D(m1))/Number(D(m0)));
 const [A,B]=q.split("/").map(Number);ck(Math.abs(v-A/B)<5e-14,"independent Wigner three-hop product");
 num+=v;wchecks++;
}
ck(wchecks===9&&Math.abs(num-169/2430648000)<1e-13&&f.z==="169/2430648000"&&r.z==="169/1964160000"&&f.b.length+f.c.length+f.d.length===0,"same-parity branches and nine signed paths");
const [fa,fb]=f.z.split("/").map(BigInt),[ra,rb]=r.z.split("/").map(BigInt);
const mat2=mul(F(fa,fb),F(ra,rb));
const site=(()=>{return {z:rat(z),mat2:rat(mat2),wchecks,shell:p0,points:poi,third:poi.map(t=>poi.map(u=>thirdEven(p0,t,u).z)),fallingTerms:f.a,pnorm:rat(F(D(m1),D(m0)))};})();
const catalogue=matches(92);
ck(shells(92).size===7792&&catalogue.total===111355&&catalogue.found.length===0&&catalogue.repeatInside===0,"complete declared range, no same-reflection tie");
ck(catalogue.pairTests.linear===613964&&catalogue.pairTests.modular===20731&&catalogue.pairTests.exact===2,"exact modular triage coverage");
return {site,catalogue};
})();
console.log(JSON.stringify(o));
