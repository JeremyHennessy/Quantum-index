// node verify-paper-ii-factorized-reverse-jet-quarter.mjs
// Integer one-slot checks, direct reverse matrices, and original bracket evaluation.
// The latter two routines specialize the openly retained global-descent verifier to new boundary grades.
const reverse=(()=>{
// Direct reverse-arrow matrices in the bounded multidegrees; no chart normalization.
const prime=65521, mod=x=>(x%prime+prime)%prime;
function inv(x){let r=1,j=prime-2;while(j){if(j&1)r=r*x%prime;x=x*x%prime;j>>=1}return r}
const fall=(a,s)=>{let r=1;for(let i=0;i<s;i++)r*=a-i;return r};
const C=(n,k)=>fall(n,k)/fall(k,k);
function reverseRank(q,n,weight){
 const s=q+1,k=n-4*s,d=q+2*s;
 const choices=Array.from({length:d+1},(_,j)=>{
  const out=[];for(let r=0;r<=s;r++)for(let t=0;t<=s;t++){
   const coeff=C(s,r)*C(s,t)*fall(j,r+t)*fall(d-j,2*s-r-t);if(coeff)out.push([r,t,j-r-t,mod(coeff)])
  }return out;
 });
 const targets=[[0,1],[2,3],[0,1,2,3]];
 function expand(ix,jj,groups){
  let out=new Map();
  function put(pos,x,y,vals,c){
   if(pos===groups.length){let key=[x,y,...vals].join(",");out.set(key,mod((out.get(key)||0)+c));return}
   let ii=groups[pos];for(let [r,t,h,a] of choices[jj[ii]]){
    let v=vals.slice();v[ii]=h;put(pos+1,x+r,y+t,v,c*a%prime);
   }
  }
  put(0,ix[0],ix[1],jj,1);for(let [a,b] of out)if(!b)out.delete(a);return out;
 }
 const spaces=Array.from({length:4},()=>new Map());
 function pivot(space,row){
  while(row.size){
   let at=null;for(let j of row.keys())if(at===null||j<at)at=j;
   const p=space.get(at),v=row.get(at);if(!p){let u=inv(v);for(let [r,a] of row)row.set(r,a*u%prime);space.set(at,row);return;}
   for(let [r,a] of p){let w=mod((row.get(r)||0)-v*a);if(w)row.set(r,w);else row.delete(r)}
  }
 }
 let cols=0;
 for(let x=0;x<=Math.min(k,weight);x++)for(let y=0;y<=Math.min(k,weight-x);y++){
  const b=weight-x-y;
  for(let i=0;i<=Math.min(b,d);i++)for(let j=0;j<=Math.min(b-i,d);j++)
  for(let l=0;l<=Math.min(b-i-j,d);l++){
   const h=b-i-j-l;if(h>d)continue;const jj=[i,j,l,h],xy=[x,y];cols++;
   const [A,B,AB]=targets.map(t=>expand(xy,jj,t));
   const stacked=new Map([...A].map(([k,v])=>["a:"+k,v]).concat([...B].map(([k,v])=>["b:"+k,v])));
   pivot(spaces[0],A);pivot(spaces[1],B);pivot(spaces[2],stacked);pivot(spaces[3],AB);
  }
 }
 return [q,n,weight,cols,...spaces.map(s=>s.size)];
}
const cases=[];
for(let w=0;w<=14;w++) cases.push(reverseRank(0,6,w));
for(let w=0;w<=10;w++) cases.push(reverseRank(1,13,w));
for(const w of [0,1,2,4,6,8]) cases.push(reverseRank(2,20,w));
for(const w of [0,1,2,4]) cases.push(reverseRank(3,27,w));
if(cases.some(([, , , ,a,b,c,d])=>a+b-c!==d))throw Error("reverse-arrow bounded-degree intersection");
const failure=[];
for(let n=4;n<=6;n++)for(let w=0;w<=2*(n-4)+8;w++){
 const v=reverseRank(0,n,w);if(v[4]+v[5]-v[6]!==v[7])failure.push(v);
}

return {cases,failure};})();
const sector=(()=>{
const P=65521, mod=x=>(x%P+P)%P;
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
 const ub=11*R-23*J+5*D,H=Math.ceil(ub/6)+70;
 const id=[0,1,2,3,4,5]; const perms=Array.from({length:8},(_,b)=>id.map(i=>b&(1<<(i>>1))?i^1:i));
 let s=250593+97*n;const rnd=()=>{s=s*48271%2147483647;return s%P};
 const rows=Array.from({length:H},()=>{const t=[[0,1],[1,0],[1,1],[1,rnd()],[1,rnd()],[1,rnd()]];
 return perms.map(pi=>E.map(([i,j])=>{const a=t[pi[i]],b=t[pi[j]];const d=mod(a[0]*b[1]-a[1]*b[0]);const v=new Uint16Array(n+1);v[0]=1;for(let u=1;u<=n;u++)v[u]=v[u-1]*d%P;return v;}))});
 const sectors=Array.from({length:8},()=>Array(H)),rank=Array(8).fill(0);
 for(const [a,b] of [[0,1],[0,2],[0,4],[2,3],[4,5]]){
  const cut=e(a,b),d=Array(6).fill(n);d[a]-=m;d[b]-=m;
  const pack=webs(d);if(pack.length!==R)throw Error("incorrect original cut dimension");
  for(const w of pack){
   w[cut]+=m;const supp=Array.from(w.entries()).filter(([i,j])=>j>0),vectors=Array.from({length:8},()=>new Int32Array(H));
   for(let p=0;p<H;p++){
    const z=new Int32Array(8);
    for(let g=0;g<8;g++){
     let u=1;const a=rows[p][g];for(const [i,j] of supp)u=u*a[i][j]%P;z[g]=u;
    }
    for(let i=1;i<8;i*=2)for(let a=0;a<8;a+=2*i)for(let j=a;j<a+i;j++){
     let A=z[j],B=z[j+i];z[j]=A+B;z[j+i]=A-B;
    }
    for(let g=0;g<8;g++)vectors[g][p]=mod(z[g]);
   }
   for(let g=0;g<8;g++){
    const a=vectors[g],ps=sectors[g];for(let i=0;i<H;i++)if(a[i]){
     const v=a[i],b=ps[i];
     if(b){for(let j=i;j<H;j++)a[j]=mod(a[j]-v*b[j]);}
     else{const d=inv(v);if(d*v%P!==1)throw Error("inverse");for(let j=i;j<H;j++)a[j]=a[j]*d%P;ps[i]=a;rank[g]++;break;}
    }
   }
  }
 }
 const got=rank.reduce((a,b)=>a+b,0);
 if(got!==ub)throw Error(JSON.stringify([n,q,got,ub,H,rank]));
 return {n,q,rank:got,rowsPerSector:H,sectorRanks:rank};
}
return [[6,0],[13,1],[20,2],[27,3]].map(([n,q])=>sectorExact(n,q));})();

const factors=(()=>{
 const check=(x,m)=>{if(!x)throw Error(m)};
 // Integer polynomial derivatives: index i is the exponent of u_1.
 function deriv(p,[u,v],s){
  for(let t=0;t<s;t++){
   const n=p.length-1; p=Array.from({length:n},(_,i)=>BigInt(n-i)*u*p[i]+BigInt(i+1)*v*p[i+1]);
  }
  return p;
 }
 const mono=(d,j)=>Array.from({length:d+1},(_,i)=>i===j?1n:0n);
 const linear=(p,[x,y],h)=>{for(let t=0;t<h;t++)p=Array.from({length:p.length+1},(_,i)=>(p[i-1]??0n)*x-(p[i]??0n)*y);return p};
 // Determinantal row rank, independently using a small prime and ordinary elimination.
 function rank(cols){
  const P=257,p=x=>Number((x%257n+257n)%257n),A=cols.map(c=>c.map(p));let i=0;
  for(let j=0;j<A[0].length;j++){
   let k=i;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;
   [A[i],A[k]]=[A[k],A[i]];
   for(let t=i+1;t<A.length;t++)if(A[t][j]){const u=A[i][j],v=A[t][j];for(let z=j;z<A[0].length;z++)A[t][z]=((u*A[t][z]-v*A[i][z])%P+P)%P;}
   i++;
  }return i;
 }
 let single=0,double=0,diagonal=0,ranges=0,adverse=0;
 for(let s=1;s<=14;s++){
  const d=3*s-1,points=[[1n,0n],[0n,2n],[2n,3n],[-4n,5n]];
  for(const X of points)for(let D of [d,d-s]){
   const cols=Array.from({length:D+1},(_,i)=>deriv(mono(D,i),X,s));
   check(rank(cols)===D-s+1,"individual surjectivity");
   const ker=Array.from({length:s},(_,i)=>linear(mono(s-1,i),X,D-s+1));
   check(rank(ker)===s&&ker.every(v=>deriv(v,X,s).every(c=>c===0n)),"exact determinant kernel");
   single++;
  }
  for(const X of points)for(const Y of points){
   const cols=Array.from({length:d+1},(_,i)=>{
    const a=deriv(deriv(mono(d,i),X,s),Y,s),b=deriv(deriv(mono(d,i),Y,s),X,s);
    check(a.every((z,k)=>z===b[k]),"opposite order same composition");return a;
   });
   check(rank(cols)===s,"product surjective");double++;
   if(X===Y)diagonal++;
  }
  for(let n=7*s-1;n<=9*s+7;n++){
   const k=n-4*s;
   const terms=a=>a.flatMap(([x,y])=>[[x,y],[x+s,y+s]]);
   const XA=terms([[-2*s,0],[s,-s]]),YB=terms([[0,-2*s],[-s,s]]);
   check(XA.every(([x,y])=>YB.every(([u,v])=>k+x+u>=-1&&k+y+v>=-1)),"opposite quotient acyclicity");
   ranges++;
  }
  const k=3*s-1;
  check(k-4*s<=-2&&k>=0,"same-order quotient contributes H1 at proved endpoint");
  check((k-1)-3*s===-2,"first unproved boundary retained");adverse++;
 }
 return {single,double,diagonal,ranges,adverse};
})();
const bad=reverse.failure.find(x=>x[0]===0&&x[1]===4&&x[2]===1);
if(JSON.stringify(bad)!=="[0,4,1,4,3,3,4,1]")throw Error("off-range witness");
if(JSON.stringify(sector.map(x=>x.rank))!=="[59,470,1585,3756]")throw Error(JSON.stringify(sector));
console.log(JSON.stringify({factors,reverseSlices:reverse.cases.length,reverseColumns:reverse.cases.reduce((t,x)=>t+x[3],0),bad,sector}));
