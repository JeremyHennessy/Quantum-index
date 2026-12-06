const execute=(P, stride, grades)=>{
// Symmetric product / marked-carrier finite cut-image rank.
const mod=a=>(a%P+P)%P;
function inv(a){let b=P-2,r=1;for(;b;b>>=1,a=mod(a*a))if(b&1)r=mod(r*a);return r}
function assert(x){if(!x)throw Error("rank certificate")}
for(let d=2;d*d<=P;d++)assert(P%d!==0);
function verify(n,K,ceilings){
 const B=new Map(),mem=new Map(),hc=new Map(),pw=Array.from({length:7},(_,i)=>64**(i+1));
 const encode=(a,z=0)=>a.reduce((x,y,i)=>x+(y+1)*pw[i],z);
 function dec(t){if(!mem.has(t)){const z=t%64,a=[];for(let y=Math.floor(t/64);y;y=Math.floor(y/64))a.push(y%64-1);mem.set(t,[a,z]);}return mem.get(t);}
 function bas(d,s,w){const id=[d,s,w].join(":");if(B.has(id))return B.get(id);
 const out=[],sum=((d+s)*n-w)/2;
 if(sum%1||sum<0){B.set(id,out);return out;}
 function rec(at,j,s0,t,i){if(!j){if(s0===0)out.push(t);return;}for(let x=at;x<=n;x++){if(j*x>s0||j*n<s0)break;rec(x,j-1,s0-x,t+(x+1)*pw[i],i+1);}}
 if(s)for(let j=0;j<=n;j++)rec(0,d,sum-j,j+1,0);else rec(0,d,sum,0,0);
 B.set(id,out);return out;
 }
 function act(v,down){const o=new Map(),j=down?1:-1;function put(m,y){o.set(m,mod((o.get(m)||0)+y));}
 for(const [t,c] of v){const [x,z]=dec(t);
  if(z){const a=z-1,zz=a+j;if(zz>=0&&zz<=n)put(t+j,c*(down?n-a:a));}
  for(let i=0;i<x.length;i++){const a=x[i],b=a+j;if(b<0||b>n)continue; const ar=x.slice();ar[i]=b;ar.sort((a,b)=>a-b);put(encode(ar,z),c*(down?n-a:a));}
 }
 for(const [t,c] of o)if(!c)o.delete(t);return o;
 }
 function m(d,s,k){return bas(d,s,k).length-bas(d,s,k+2).length;}
 function highs(d,s,w){const key=[d,s,w].join(":");if(hc.has(key))return hc.get(key);
 const a=bas(d,s,w),b=bas(d,s,w+2),idx=new Map(a.map((x,i)=>[x,i]));const rows=new Map(b.map(x=>[x,new Uint32Array(a.length)]));for(const x of a)for(const [y,c] of act([[x,1]],false))rows.get(y)[idx.get(x)]=c;
 const rr=[...rows.values()],piv=[];let j=0;
 for(let i=0;i<a.length&&j<rr.length;i++){let k=j;while(k<rr.length&&!rr[k][i])k++;if(k===rr.length)continue;[rr[j],rr[k]]=[rr[k],rr[j]];const c=inv(rr[j][i]);for(let l=i;l<a.length;l++)rr[j][l]=mod(rr[j][l]*c);for(k=j+1;k<rr.length;k++){const q=rr[k][i];if(q)for(let l=i;l<a.length;l++)rr[k][l]=mod(rr[k][l]-q*rr[j][l]);}piv.push(i);j++}
 assert(piv.length===b.length);
 const out=a.flatMap((_,i)=>{if(piv.includes(i))return [];const v=new Uint32Array(a.length);v[i]=1;for(let k=piv.length-1;k>=0;k--){let s=0;for(let l=piv[k]+1;l<a.length;l++)s=mod(s+rr[k][l]*v[l]);v[piv[k]]=mod(-s)}const x=new Map(a.flatMap((q,l)=>v[l]?[[q,v[l]]]:[]));assert(!act(x,false).size);return [x]});
 hc.set(key,out);return out;}
 const LC=new Map();
 function ladder(v,k){if(LC.has(v))return LC.get(v);const a=[v];for(let i=1;i<=k;i++)a.push(act(a[i-1],true));assert(!act(a[k],true).size);LC.set(v,a);return a;}
 function cup(v,w,k){const a=ladder(v,k),b=ladder(w,k),out=new Map();for(let j=0;j<=k;j++){for(const [x,c] of a[j])for(const [y,e] of b[k-j]){const [v,z]=dec(x),[w,u]=dec(y);const t=encode(v.concat(w).sort((a,b)=>a-b),z+u);out.set(t,mod((out.get(t)||0)+(j%2?-1:1)*c*e));}}for(const [x,c] of out)if(!c)out.delete(x);assert(!act(out,false).size&&!act(out,true).size);return out;}

 const probes=bas(6,0,0).filter((_,i)=>i%stride===0);
 function picks(a,k){const out=new Map();for(let b=1;b<(1<<a.length)-1;b++){
 let v=[],w=[];for(let i=0;i<a.length;i++)((b>>i)&1?v:w).push(a[i]);
 if(v.length!==k)continue;out.set(encode(v),[v,w]);
 }return [...out.values()];}
 const d2=new Map(probes.map(k=>[k,picks(dec(k)[0],2).map(([a,b])=>[a,b,picks(b,2)])]));
 const d3=new Map(probes.map(k=>[k,picks(dec(k)[0],3)]));
 const sum=a=>a.reduce((s,j)=>s+j,0);
 const bc=Array.from({length:2*n+1},(_,i)=>{let c=[1];for(let j=1;j<=i;j++)c.push(mod(c.at(-1)*(i+1-j)*inv(j)));return c;});
 const pair=new Map(),fac=[1];
 for(let i=1;i<=2*n;i++)fac.push(mod(fac.at(-1)*i));
 for(let j=0;j<=n;j+=2){const r=n-j,v=new Map();assert(r%2===0);
  for(let i=0;i<=r-i;i++)v.set(encode([i,r-i]),mod((i%2?-1:1)*bc[r][i]*(i===r-i?1:2)));
  assert(!act(v,false).size);
  pair.set(j,ladder(v,2*j).map((w,i)=>new Map([...w].map(([b,x])=>[b,mod(x*fac[2*j-i])]))));
 }
 function pcol(j1,j2,j3){
 const A=j1+j2-j3,B=j1+j3-j2,C=j2+j3-j1,W=new Map();
 for(let u=0;u<=A;u++)for(let v=0;v<=B;v++)for(let w=0;w<=C;w++){
  const id=(u+v)*128+A-u+w,cf=mod(((u+v+w)%2?-1:1)*bc[A][u]*bc[B][v]*bc[C][w]);W.set(id,mod((W.get(id)||0)+cf));
 }const out=new Map();
 for(const t of probes){let g=0;for(const [x,y,prs]of d2.get(t)){
  const i=sum(x)-n+j1,l=pair.get(j1)[i]?.get(encode(x));if(!l)continue;
  for(const [v,w]of prs){const j=sum(v)-n+j2,k=sum(w)-n+j3,n2=pair.get(j2)[j]?.get(encode(v)),n3=pair.get(j3)[k]?.get(encode(w));
   if(n2&&n3)g=mod(g+mod(mod(l*n2)*n3)*(W.get(i*128+j)||0));
  }
 }if(g)out.set(t,g);}return out;
 }
 function tcol(v,w,k){
  const a=ladder(v,k),b=ladder(w,k),o=new Map();for(const t of probes){
   let zz=0;for(const [x,y]of d3.get(t)){
    const j=sum(x)-(3*n-k)/2,l=a[j]?.get(encode(x)),r=b[k-j]?.get(encode(y));
    if(l&&r)zz=mod(zz+(j%2?-1:1)*l*r);
   }
   if(zz)o.set(t,zz);
  }return o;
 }
 const cols=new Map();
 function add(v){for(const [a,w]of cols){const c=v.get(a);if(!c)continue;for(const [b,d]of w){const y=mod((v.get(b)||0)-c*d);if(y)v.set(b,y);else v.delete(b)}}if(v.size){const [a,c]=v.entries().next().value;const s=inv(c);for(const [b,d]of v)v.set(b,mod(s*d));cols.set(a,v);}}
 let np=0,nt=0,triple=0,cp=0;
 for(const a of pair.keys())if(a<=Math.floor(K/2))for(const b of pair.keys())if(b>=a)for(const c of pair.keys())if(c>=b&&c<=a+b){add(pcol(a,b,c));np++;}
 const pr=cols.size;
 for(let k=0;k<=K;k++){
 cp+=m(2,0,k)*m(4,0,k);
 const M=m(3,0,k);triple+=M*(M+(k%2?-1:1))/2;
 if(!M)continue;
 const a=highs(3,0,k);for(let i=0;i<a.length;i++)for(let j=i+(k%2?1:0);j<a.length;j++){add(tcol(a[i],a[j],k));nt++;}
 }
 const nr=cols.size,amb=m(6,0,0),matchN=match(n,K)[0];
 assert(n>=6*(K>>1)+2);
 assert(pr<=Math.min(cp-matchN,amb)&&nr<=Math.min(cp+triple-matchN,amb));
 return {n,K,amb,cp,triple,match:matchN,pr,nr,np,nt,probes:probes.length};
}
function match(n,K){
const q=K>>1;
let m6=0,m5=0;
for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let c=b;c<=n;c++){
if(!(Math.abs(a-b)<=c&&c<=a+b))continue;
const active=[a,b,c].filter(j=>j<=q).length;
if(active<2||(n-b)%2||(n-c)%2)continue;
m5+=b!==c?active-1:(a%2?+(b<=q):+(a<=q)+ +(b<=q)-1);
if(a>b||(n-a)%2)continue;
if(a<b&&b<c)m6+=active-1;
else if(a!==c){const rep=a===b?a:b,other=a===b?c:a;m6+=+(rep<=q)+ +(other<=q)-1;}
}
return [m6,m5];
}

return grades.map(([n,k])=>verify(n,k));};
const grades=[[24,6],[40,10],[48,12],[56,14]];
const check=(z,a)=>{const o=[z.n,z.K,z.amb,z.cp,z.triple,z.match,z.pr,z.nr];if(o.some((v,i)=>v!==a[i]))throw Error('exact ceiling not reached');};
const res=execute(65521,101,grades);
const values=[[24,6,29,13,3,1,12,15],[40,10,91,41,7,5,36,43],[48,12,141,80,13,13,67,80],[56,14,207,93,16,13,80,96]];
for(let i=0;i<res.length;i++)check(res[i],values[i]);
const independent=execute(1009,107,[[40,10]])[0];
check(independent,values[1]);
console.log(JSON.stringify({res,independent}));
