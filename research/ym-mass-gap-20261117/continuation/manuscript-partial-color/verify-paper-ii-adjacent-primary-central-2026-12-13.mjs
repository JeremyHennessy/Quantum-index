
const ck=(a,m)=>{if(!a)throw Error(m)};
function bin(n,k){if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;}
function detP(n,t,L){
 let A=Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>bin(n,t+i-j)));let prev=1n;
 for(let k=0;k+1<L;k++){const p=A[k][k];ck(p>0n,"positive leading minor");for(let i=k+1;i<L;i++)for(let j=k+1;j<L;j++){
  const z=A[i][j]*p-A[i][k]*A[k][j];ck(z%prev===0n,"Bareiss integer division");A[i][j]=z/prev;
 }prev=p;}return A[L-1][L-1];
}
let dets=0,strips=0;
for(let q=0;q<=9;q++){
 const s=q+1,p=2*s;for(let t=0;t<=p;t++)for(let l=1;l<=2*q+1;l++){
   ck(detP(p,t,l)>0n,"positive truncated Toeplitz minor");dets++;
 }
 const m=8*s,n=m+q;
 for(let j=0;j<=q;j++)for(let w=0;w<=n+2*j;w++){
  const lo=Math.max(q+1,w-2*j),hi=Math.min(m-1,w);if(lo>hi)continue;
  const t=Math.max(0,q+1+p-lo);ck(t<=p&&hi+t<m,"interior chosen rows");strips++;
 }
 ck(detP(m,3*s,q+1)>0n,"central collinear specialization");
}
// Terms surviving a wedge in a truncated ring near its top degree cannot be
// justified by a bound using one fixed direction instead of the whole binary direction.
const adverse={m:5,n:6,p:2,dimFrom:2*5-6-1,dimTo:2*5-(6+2)-1};ck(adverse.dimTo<adverse.dimFrom,"fixed specialization loses columns");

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
 const ub=11*R-22*J+4*D,H=Math.ceil(ub/2.5)+65;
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
return [[10,1],[11,1],[12,1],[13,1],[16,2],[20,2],[23,2]].map(([n,q])=>sectorExact(n,q));})();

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

 
return [full(10,1),full(13,1)];})();

const local=(()=>{
const p=65521,mod=x=>{const y=x%p;return y<0?y+p:y;};
function inv(x){let z=1;for(let b=p-2;b;b>>=1,x=x*x%p)if(b&1)z=z*x%p;return z;}
function check(n,q){
 const s=q+1,m=n-q,k=n-4*s,F=[1],I=[1];for(let j=1;j<=2*n+10;j++){F[j]=j*F[j-1]%p;I[j]=inv(F[j]);}
 const falling=(a,b)=>a>=b?F[a]*I[a-b]%p:0,C=(a,b)=>b<=a&&b>=0?falling(a,b)*I[b]%p:0;
 const ranks=new Map();let count=0,nn=0;
 for(let r=q+1;r<m;r++)for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
  const v=new Map();for(let t=0;t<=m;t++)for(let dx=0;dx<=s;dx++)for(let dy=0;dy<=s;dy++){
   const a=r+dx+dy;if(a<q+1+2*s||a>=m)continue;
   const X=t+i,Y=m-t+j,x=X-s-dx,y=Y-s-dy;if(x<0||x>k||y<0||y>k)continue;
   let z=(t%2?p-1:1)*C(m,t)%p*C(s,dx)%p*C(s,dy)%p;
   z=z*falling(X,s+dx)%p*falling(n-X,3*s-dx)%p*falling(Y,s+dy)%p*falling(n-Y,3*s-dy)%p;
   const zkey=a*(k+1)+x,hit=mod((v.get(zkey)||0)+z);if(hit)v.set(zkey,hit);else v.delete(zkey);
  }
  const w=r+i+j;if(!ranks.has(w))ranks.set(w,new Map());const P=ranks.get(w);count++;
  while(v.size){
   let l=Infinity;for(const c of v.keys())if(c<l)l=c;
   const x=v.get(l),u=P.get(l);
   if(u){for(const [j,c] of u){const a=mod((v.get(j)||0)-x*c);if(a)v.set(j,a);else v.delete(j);}}
   else{const y=inv(x);for(const [j,c] of v)v.set(j,c*y%p);P.set(l,v);nn++;break;}
  }
 }
 return {n,q,count,rank:nn,deficit:count-nn};
}
return [[6,0],[10,1],[13,1],[16,2],[19,2],[20,2],[27,3],[34,4],[41,5],[48,6]].map(([n,q])=>check(n,q));})();
const expected=[339,383,427,471,1193,1589,1886];ck(JSON.stringify(sector.map(x=>x.rank))===JSON.stringify(expected),"exact physical lower ranks");ck(unfactored.every(t=>sector.find(x=>x.n===t[0]&&x.q===t[1])?.rank===t[2]),"unfactored evaluation matches");ck(local.find(x=>x.n===19)?.deficit===12&&local.filter(x=>x.n>=7*x.q+6).every(x=>!x.deficit),"genuine zero-spinor component and adverse specialization");console.log(JSON.stringify({dets,strips,adverse,sector,unfactored,local}));
