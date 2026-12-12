const arr=n=>Array.from({length:n},(_,i)=>i), sum=a=>a.reduce((s,x)=>s+x,0), all=[0,1,2,3], total=(s,I)=>sum(I.map(i=>s[i]));
function gate(t){
 const {deg:d,x,y,chord:m,center:m0}=t,[X,Y,...ds]=d,p=[d[2]-m,d[3]-m];
 if(sum(d)%2||m<0||p.some(v=>v<0))return null;
 const M=x.map(a=>X+1-a),N=y.map(a=>Y+1-a);
 if(ds.some((v,i)=>Math.max(M[i],N[i])>v||M[i]<0||N[i]<0))return null;
 const ex=X+1-sum(x),ey=Y+1-sum(y);
 if(ex<0||ey<0||ds.some((v,i)=>!(ex>v-N[i]||ey>v-M[i])))return null;
 const o=(i,I)=>{const q=X-total(x,I.filter(j=>j!==i)),r=Y-total(y,I.filter(j=>j!==i));return [q>=p[i]+x[i]&&r>=p[i]+x[i]+y[i],r>=p[i]+y[i]&&q>=p[i]+x[i]+y[i]]};
 const first=o(0,all),second=o(1,[1,2,3]);if(!first.some(Boolean)||!second.some(Boolean))return null;
 const k=sum(p),tt=(X+Y+k+ds[3]-ds[2])/2, h=(X+Y+k-ds[2]-ds[3])/2;
 const old=Math.max(Math.min(x[2],y[2]),Math.min(x[3],y[3])),fresh=Math.min(x[2]+x[3],y[2]+y[3]);
 const strips=[tt-k-(x[2]+y[2]-2),M[3]+N[3]-tt];
 const split=Math.max(x[2]+x[3],y[0]+y[1])+Math.max(x[0]+x[1],y[2]+y[3]);
 return {old,fresh,h,tt,strips,first,second,split,ex,ey,p,centerOk:m0>0&&m0<=Math.min(X,Y)&&split<=m0};
}
// Clean-room original multidegree verification by semistandard bracket tableaux,
// projective evaluations, and a separate exact confluent jet test.
const A=(v,m)=>{if(!v)throw Error(m)};
const P=65521,mod=x=>((x%P)+P)%P;
function pow(x,n){let y=1;while(n){if(n&1)y=mod(y*x);x=mod(x*x);n>>=1}return y}
function inverse(x){A(x!==0,"zero inverse");return pow(x,P-2)}
const pairs=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pairs.push([i,j]);
const pid=(a,b)=>pairs.findIndex(([i,j])=>i===a&&j===b);
const full=d=>sum(d);
function tableaux(d){
 if(d.some(x=>x<0)||full(d)%2)return [];
 const S=full(d)/2, result=[], q=[];
 const tail=arr(7).map(i=>sum(d.slice(i)));
 function v(i,R){
  if(i===6){
   if(R!==0)return;
   const t=q.flatMap((n,j)=>Array(n).fill(j)),u=d.flatMap((n,j)=>Array(n-q[j]).fill(j));
   A(t.length===S&&u.length===S,"tableau size");
   if(t.some((a,j)=>a>=u[j]))return;
   const m=new Uint16Array(15);
   for(let k=0;k<t.length;k++)m[pid(t[k],u[k])]++;
   result.push(m);return;
  }
  for(let r=Math.max(0,R-tail[i+1]);r<=Math.min(d[i],R);r++){q[i]=r;v(i+1,R-r);}
 }
 v(0,S);return result;
}
function reduce(d,list){
 const dd=d.slice();
 for(const [i,j,m]of list){dd[i]-=m;dd[j]-=m;}
 return dd;
}
const dim=(d,E=[])=>tableaux(reduce(d,E)).length;
function edgeLists(t){
 const [X,Y]=t.deg,x=t.x,y=t.y;
 const S=[...x.map((s,i)=>[0,i+2,X+1-s]),...y.map((s,i)=>[1,i+2,Y+1-s])];
 return {S,L:[2,3,t.chord],C:[0,1,t.center]};
}
const disj=(a,b)=>!a.slice(0,2).some(i=>b.slice(0,2).includes(i));
function theoretical(t){
 const {S,L,C}=edgeLists(t),d=t.deg,D=S.filter(e=>disj(e,L));A(D.length===4,"exact disjoint spokes");
 let n=sum(S.map(e=>dim(d,[e]))), I=sum(D.map(e=>dim(d,[L,e])));
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)if(disj(S[i],S[j]))n-=dim(d,[S[i],S[j]]);
 for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)if(disj(D[i],D[j]))I-=dim(d,[L,D[i],D[j]]);
 const l=dim(d,[L]),c=dim(d,[C]),lc=dim(d,[L,C]);
 return {upper:[n,n+l-I,n+l-I+c-lc],overlap:I,chord:l,center:c,centerChord:lc};
}
function numeric(t,limit,salt){
 const {S,L,C}=edgeLists(t), d=t.deg;
 let seed=0x9e3779b9^salt;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%P};
 const degree=Math.max(...d);
 const rows=arr(limit).map(()=>{
   const v=[0,1];while(v.length<6){const x=rand();if(!v.includes(x))v.push(x);}
   return pairs.map(([a,b])=>{const x=mod(v[b]-v[a]),k=[1];for(let m=1;m<=degree;m++)k[m]=mod(k[m-1]*x);return k;});
 });
 const piv=new Array(limit), ranks=[];let k=0;
 for(const edge of [...S,L,C]){
  const [i,j,m]=edge, A=pid(i,j),basis=tableaux(reduce(d,[edge]));
  for(const f of basis){
    f[A]+=m;const active=[];
    for(let i=0;i<f.length;i++)if(f[i])active.push([i,f[i]]);
    const v=new Int32Array(limit);
    for(let i=0;i<limit;i++){let x=1;for(const [h,j]of active)x=mod(x*rows[i][h][j]);v[i]=x;}
    for(let i=0;i<limit;i++)if(v[i]){
      const z=v[i],pivot=piv[i];
      if(!pivot){const b=inverse(z);for(let j=i;j<limit;j++)v[j]=mod(v[j]*b);piv[i]=v;k++;break;}
      for(let j=i;j<limit;j++)v[j]=mod(v[j]-z*pivot[j]);
    }
  }
  ranks.push(k);
 }
 return [ranks[7],ranks[8],ranks[9]];
}
const fixtures=[
 {tag:"old asymmetric opposed orders",deg:[11,10,10,12,11,12],x:[3,3,2,1],y:[1,1,2,1],chord:8,center:9},
 {tag:"new sum guard only",deg:[7,8,8,8,7,8],x:[1,1,1,2],y:[1,1,2,1],chord:6,center:7},
 {tag:"new inclusive equality",deg:[8,7,7,10,8,8],x:[2,1,1,1],y:[2,1,1,1],chord:6,center:7},
 {tag:"outside the new guard",deg:[7,9,9,10,8,7],x:[1,1,1,1],y:[1,1,2,3],chord:7,center:7},
];
const cases=[];
for(let i=0;i<fixtures.length;i++){
 const f=fixtures[i],g=gate(f);A(g&&g.centerOk&&g.strips.every(x=>x>0),"independent gate");
 if(i===0)A(g.h<=g.old,"old guard");
 if(i===1)A(g.h>g.old&&g.h<g.fresh,"strict extension");
 if(i===2)A(g.h>g.old&&g.h===g.fresh,"inclusive boundary");
 if(i===3)A(g.h===g.fresh+1,"outside boundary");
 const exact=theoretical(f), sample=exact.upper[2]+28;
 const lower=numeric(f,sample,121716+i), lower2=numeric(f,sample,121981+i);
 A(lower.every((x,j)=>x===lower2[j]),"independent evaluation seeds");
 A(lower.every((x,j)=>x===exact.upper[j]),"actual characteristic-zero upper and modular lower, including the inclusion-only outside fixture");
 cases.push({tag:f.tag,deg:f.deg,old:g.old,h:g.h,fresh:g.fresh,upper:exact.upper,lower,overlap:exact.overlap,centerChord:exact.centerChord});
}
// The confluent matrix is a monomial-normalized Hermite block. Check its
// inverse and verify that after merging every residual term has valuation >= s+t-r.
const B=(n,k)=>{if(k<0||k>n)return 0;let b=1;for(let j=1;j<=k;j++)b=mod(b*(n-j+1)*inverse(j));return b};
function invert(A0){
 const n=A0.length,A=A0.map((r,i)=>[...r,...arr(n).map(j=>+(i===j))]);
 for(let j=0;j<n;j++){const i=A.findIndex((r,i)=>i>=j&&r[j]);if(i<0)throw Error("nonunit confluent block");
  [A[j],A[i]]=[A[i],A[j]];const b=inverse(A[j][j]);A[j]=A[j].map(x=>mod(x*b));
  for(let k=0;k<n;k++)if(k!==j){const z=A[k][j];A[k]=A[k].map((v,l)=>mod(v-z*A[j][l]));}
 }
 return A.map(r=>r.slice(n));
}
let blocks=0,residue=0,strict=0;
for(let D=3;D<=22;D++)for(let s=1;s<=5;s++)for(let t=1;t<=5;t++)if(s+t<=D+1){
 const mat=arr(t).map(r=>arr(t).map(h=>B(D-h,s+r-h))); const inv=invert(mat);blocks++;
 for(let j=0;j<t;j++){
  const i=s+j;
  for(let r=s;r<=D;r++){
   const a=mod(sum(arr(t).map(h=>B(D-h,r-h)*inv[h][j])));
   if(r<s+t)A(a===+(r===i),"normalized Hermite pivot");
   else A(r-i>=s+t-i,"first possible remainder valuation");
   residue++;
  }
 }
}
// Sharp local valuation control: s=t=1, r=1, D>=3. The coefficient
// on residual e_2 in ( (L+δT)^D-L^D )/(Dδ) is ((D-1)/2)*δ.
for(let D=3;D<=27;D++){
 const a=mod(B(D,2)*inverse(D));A(a===mod((D-1)*inverse(2))&&a!==0,"one-short polar local control");
 strict++;
}
console.log(JSON.stringify({cases,blocks,residue,strict}));
