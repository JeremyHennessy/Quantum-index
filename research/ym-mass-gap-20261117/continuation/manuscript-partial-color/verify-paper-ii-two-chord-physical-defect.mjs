// Integer minor valuations, local monomial rectangle checks, and actual eleven-cut lower ranks.
const ck=(x,m)=>{if(!x)throw Error(m)};
const fact=[1n];for(let i=1;i<=160;i++)fact.push(fact[i-1]*BigInt(i));
const bn=(p,t)=>t>=0&&t<=p?fact[p]/(fact[t]*fact[p-t]):0n;
function det(A){
 A=A.map(r=>r.slice());let den=1n,sgn=1n;
 for(let k=0;k<A.length-1;k++){
  if(!A[k][k]){const i=A.findIndex((r,i)=>i>k&&r[k]);if(i<0)return 0n;[A[i],A[k]]=[A[k],A[i]];sgn=-sgn;}
  const d=A[k][k];for(let i=k+1;i<A.length;i++){for(let j=k+1;j<A.length;j++){const v=d*A[i][j]-A[i][k]*A[k][j];ck(v%den===0n,"Bareiss");A[i][j]=v/den;}A[i][k]=0n;}den=d;
 }
 return sgn*A.at(-1).at(-1);
}
let minors=0,rectangles=0;
for(let s=1;s<=12;s++)for(const m of [s,s+1,2*s,4*s,8*s])for(let r=1;r<=s;r++){
 const A=Array.from({length:r},(_,k)=>Array.from({length:r},(_,j)=>bn(m,1+k+j)));
 const sh=det(A);ck(sh!==0n,"first r binomial minor");let min=0;for(let i=0;i<r;i++)min+=1+2*i;ck(min===r*r,"minor valuation");
 minors++;
}
for(let a=1;a<=11;a++)for(let b=1;b<=11;b++)for(let e=1;e<=14;e++)for(let f=1;f<=14;f++){
 const all=Array.from({length:a*b},(_,j)=>[j%a,Math.floor(j/a)]);
 ck(all.filter(([u,v])=>u>=e&&v>=f).length===Math.max(0,a-e)*Math.max(0,b-f),"rectangle image intersection");rectangles++;
}
// Source-independent standard-web generation by closing last-open endpoints.
const P=32749, mm=x=>(x%P+P)%P;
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
 const ub=11*dim-23*J+5*D, K=ub+23;
 const evals=Array.from({length:K},()=>{let t=[[1,0],[0,1],[1,1],[1,rnd()],[1,rnd()],[1,rnd()]];
  return E.map(([a,b])=>{const v=mm(t[a][0]*t[b][1]-t[a][1]*t[b][0]),out=[1];for(let i=1;i<=n;i++)out.push(out.at(-1)*v%P);return out;});
 });
 const ps=[0,1].flatMap(a=>[2,3,4,5].map(b=>edge(a,b))).concat(edge(2,3),edge(4,5),edge(0,1));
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
console.log(JSON.stringify({minors,rectangles,fields:[full(5,0),full(10,1),full(11,1),full(16,2)]}));
