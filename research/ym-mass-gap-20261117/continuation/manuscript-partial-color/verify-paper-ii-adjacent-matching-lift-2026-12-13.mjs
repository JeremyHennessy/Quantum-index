// Original coefficient syzygies, polar lifts and independent bracket ranks in the proved range.
// Run with native Node; no libraries or private inputs.
const syz=(()=>{
const p=65521,mx=x=>{const z=x%p;return z<0?z+p:z};
function inv(x){let t=1;for(let j=p-2;j;j>>=1,x=x*x%p)if(j&1)t=t*x%p;return t;}
const edges=[[0,2],[0,3],[1,2],[1,3]];
function vec(n,q,h,w){
 const m=n-q,d=[n,n,n,h],base=h+1,enc=z=>z.reduce((x,y)=>x*base+y,0),C=[1];
 for(let i=1;i<=m;i++)C.push(C.at(-1)*(m-i+1)%p*inv(i)%p);
 function mon(ds,z,f){function go(i,r,a){if(i===4){if(!r)f(a);return;}for(let j=0;j<=Math.min(r,ds[i]);j++)go(i+1,r-j,a.concat(j));}if(z>=0)go(0,z,[]);}
 let count=0,prod=0;const rows=new Map();
 for(const [a,b] of edges){
  const ds=d.slice();ds[a]-=m;ds[b]-=m;
  mon(ds,w-m,z=>{
    count++;const v=new Map();
    for(let t=0;t<=m;t++){const k=z.slice();k[a]+=t;k[b]+=m-t;v.set(enc(k),t%2?p-C[t]:C[t]);}
    while(v.size){let l=Infinity;for(const i of v.keys())if(i<l)l=i;const x=v.get(l),want=rows.get(l);
      if(want){for(const [i,k] of want){const y=mx((v.get(i)||0)-x*k);if(y)v.set(i,y);else v.delete(i);}}
      else{const y=inv(x);for(const[i,k]of v)v.set(i,k*y%p);rows.set(l,v);break;}
    }
  });
 }
 mon(d.map(a=>a-m),w-2*m,()=>prod++);
 return {n,q,h,w,cols:count,matchingSyzygies:2*prod,rank:rows.size,excess:count-2*prod-rows.size};
}
const cases=[];
for(const [n,q,h] of [[5,0,5],[8,1,11],[10,1,13],[14,2,20],[16,2,22]]){
 const m=n-q;for(const w of [m,m+2,2*m-1,2*m,2*m+1])cases.push(vec(n,q,h,w));
}
if(cases.some(x=>x.excess))throw Error(JSON.stringify(cases.filter(x=>x.excess)));
let polar=0;
for(let q=0;q<=32;q++)for(let t=0;t<=q;t++){
 const r=q+t;
 for(let j=0;j<=2*r;j++){
  const jb=Math.min(j,r),jd=j-jb;
  if(jb>r||jd>r||jb+jd!==j)throw Error("polar lift");
  polar++;
 }
}
const adverse=vec(10,1,18,18);if(adverse.excess!==1)throw Error('extra same-leaf product at d-degree 2m');
return {cases,columns:cases.reduce((a,v)=>a+v.cols,0),syzygies:cases.reduce((a,v)=>a+v.matchingSyzygies,0),adverse,polar};
})();
const sector=(()=>{
const P=32749, mod=x=>{let r=x%P;return r<0?r+P:r;};
function inv(x){let v=1,j=P-2;while(j){if(j&1)v=v*x%P;x=x*x%P;j>>=1}return v}
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);const e=(a,b)=>E.findIndex(([i,j])=>i===a&&j===b);
function webs(degs){
 const out=[];function go(i,stk,w){
  if(i===6){if(!stk.length)out.push(w);return;}
  for(let k=0;k<=Math.min(degs[i],stk.length);k++){
   const s=stk.slice(),ww=w.slice();for(let j=0;j<k;j++)ww[e(s.pop(),i)]++;
   for(let j=k;j<degs[i];j++)s.push(i);
   if(s.length<=degs.slice(i+1).reduce((a,b)=>a+b,0))go(i+1,s,ww);
  }
 }go(0,[],new Uint8Array(15));return out;
}
function sectorExact(n,q){
 const m=n-q,R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,D=((q+1)**3+q+1)/2;
 const ub=11*R-22*J+4*D,H=Math.ceil(ub/3.15)+60;
 const id=[0,1,2,3,4,5]; const perms=[[0,1,2,3,4,5],[1,0,2,3,4,5],[0,1,2,4,3,5],[1,0,2,4,3,5]];
 let s=81721+47*n;const rnd=()=>{s=s*48271%2147483647;return s%P};
 const rows=Array.from({length:H},()=>{const t=[[0,1],[1,0],[1,1],[1,rnd()],[1,rnd()],[1,rnd()]];
 return perms.map(pi=>E.map(([i,j])=>{const a=t[pi[i]],b=t[pi[j]];const d=mod(a[0]*b[1]-a[1]*b[0]);const v=new Uint16Array(n+1);v[0]=1;for(let u=1;u<=n;u++)v[u]=v[u-1]*d%P;return v;}))});
 const sectors=Array.from({length:4},()=>Array(H)),rank=Array(4).fill(0);
 for(const [a,b] of [[0,1],[0,2],[0,3],[0,5],[2,3]]){
  const cut=e(a,b),d=Array(6).fill(n);d[a]-=m;d[b]-=m;
  const pack=webs(d);if(pack.length!==R)throw Error("incorrect original cut dimension");
  for(const w of pack){
   w[cut]+=m;const supp=Array.from(w.entries()).filter(([i,j])=>j>0),vectors=Array.from({length:4},()=>new Int32Array(H));
   for(let p=0;p<H;p++){
    const z=new Int32Array(4);
    for(let g=0;g<4;g++){
     let u=1;const a=rows[p][g];for(const [i,j] of supp)u=u*a[i][j]%P;z[g]=u;
    }
    for(let i=1;i<4;i*=2)for(let a=0;a<4;a+=2*i)for(let j=a;j<a+i;j++){
     let A=z[j],B=z[j+i];z[j]=A+B;z[j+i]=A-B;
    }
    for(let g=0;g<4;g++)vectors[g][p]=mod(z[g]);
   }
   for(let g=0;g<4;g++){
    const a=vectors[g],ps=sectors[g];for(let i=0;i<H;i++)if(a[i]){
     const v=a[i],b=ps[i];
     if(b){for(let j=i;j<H;j++)a[j]=mod(a[j]-v*b[j]);}
     else{const d=inv(v);if(d*v%P!==1)throw Error("inverse");for(let j=i;j<H;j++)a[j]=a[j]*d%P;ps[i]=a;rank[g]++;break;}
    }
   }
  }
 }
 const got=rank.reduce((a,b)=>a+b,0);
 if(got>ub)throw Error(JSON.stringify([n,q,got,ub,H,rank]));
 return {n,q,rank:got,upper:ub,rowsPerSector:H,sectorRanks:rank};
}
return [[17,1],[26,2]].map(([n,q])=>sectorExact(n,q));})();

const unfactored=(()=>{const ck=(x,m)=>{if(!x)throw Error(m)};
// Source-independent standard-web generation by closing last-open endpoints.
const P=65521, mm=x=>(x%P+P)%P;
const inv=x=>{let z=1,k=P-2;while(k>0){if(k%2)z=z*x%P;x=x*x%P;k>>=1;}return z;};
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);const edge=(a,b)=>E.findIndex(([i,j])=>i===a&&j===b);
function webs(deg){
 const out=[];const N=deg.reduce((a,x)=>a+x,0);if(N%2)return out;
 function go(i,stack,w){
  if(i===6){if(stack.length===0)out.push(w);return;}
  for(let k=0;k<=Math.min(deg[i],stack.length);k++){
   const ww=w.slice(),s=stack.slice();
   for(let j=0;j<k;j++)ww[edge(s.pop(),i)]++;
   for(let j=k;j<deg[i];j++)s.push(i);
   if(s.length<=deg.slice(i+1).reduce((a,x)=>a+x,0))go(i+1,s,ww);
  }
 }
 go(0,[],new Uint8Array(E.length));return out;
}
function full(n,q){
 let z=227+17*n;const rnd=()=>{z=(z*48271)%2147483647;return z%P;};
 const m=n-q, dim=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,D=((q+1)**3+q+1)/2;
 const ub=11*dim-22*J+4*D, K=ub+23;
 const evals=Array.from({length:K},()=>{let t=[[1,0],[0,1],[1,1],[1,rnd()],[1,rnd()],[1,rnd()]];
  return E.map(([a,b])=>{const v=mm(t[a][0]*t[b][1]-t[a][1]*t[b][0]),out=[1];for(let i=1;i<=n;i++)out.push(out.at(-1)*v%P);return out;});
 });
 const ps=[0,1].flatMap(a=>[2,3,4,5].map(b=>edge(a,b))).concat(edge(2,3),edge(2,4),edge(0,1));
 const piv=[];
 for(const cut of ps){
   const [a,b]=E[cut],d=Array(6).fill(n);d[a]-=m;d[b]-=m;
   const pack=webs(d);ck(pack.length===dim,"true spanning bracket columns per cut");
   for(const e of pack){e[cut]+=m;const use=Array.from(e.entries()).filter(x=>x[1]);const col=Int32Array.from(evals,row=>{let prod=1;for(const [j,p] of use)prod=prod*row[j][p]%P;return prod;});
    for(let i=0;i<K;i++){
      if(!col[i])continue;
      const v=col[i];
      if(piv[i]){const b=piv[i];for(let j=i;j<K;j++)col[j]=mm(col[j]-v*b[j]);}
      else{const r=inv(v);ck(r*v%P===1,"prime inverse");for(let j=i;j<K;j++)col[j]=col[j]*r%P;piv[i]=col;break;}
    }
   }
 }
 const got=piv.filter(Boolean).length;ck(got===ub,"exact lower equals independent analytic upper");return [n,q,got,K];
}

 
return [full(17,1)];})();

if(syz.columns!==5620||syz.syzygies!==42||syz.polar!==36465||syz.adverse.excess!==1)throw Error("independent four-spoke checks");
if(JSON.stringify(sector.map(x=>x.rank))!=="[647,2183]"||unfactored[0][2]!==647)throw Error("original rank checks");
console.log(JSON.stringify({columns:syz.columns,slices:syz.cases.length,relations:syz.syzygies,polar:syz.polar,adverse:syz.adverse,sector,unfactored}));
