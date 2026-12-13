// Three distinct fixtures: literal reverse operators, factored original rank, and unfactored original lower.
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
for(let weight=0;weight<=14;weight++)cases.push(reverseRank(0,7,weight));
for(let weight=0;weight<=7;weight++)cases.push(reverseRank(1,17,weight));
for(let weight of [0,1,2,4,6,8])cases.push(reverseRank(2,27,weight));
if(cases.some(([, , , ,a,b,c,d])=>a+b-c!==d))throw Error("reverse-arrow bounded-degree intersection");
const failure=[];
for(let n=4;n<=6;n++)for(let w=0;w<=2*(n-4)+8;w++){
 const v=reverseRank(0,n,w);if(v[4]+v[5]-v[6]!==v[7])failure.push(v);
}

return {cases,failure};})();
const sector=(()=>{
const P=32749, mod=x=>(x%P+P)%P;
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
 let s=81721+47*n;const rnd=()=>{s=s*48271%2147483647;return s%P};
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
return [[7,0],[17,1],[27,2]].map(([n,q])=>sectorExact(n,q));})();
const unfactored=(()=>{const ck=(x,m)=>{if(!x)throw Error(m)};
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

 
return [full(7,0),full(17,1)];})();
const adverse=reverse.failure.find(([q,n,w])=>q===0&&n===4&&w===1);
if(JSON.stringify(adverse)!=="[0,4,1,4,3,3,4,1]")throw Error("off-range four-column obstruction");
if(unfactored.some(([n,q,r],i)=>[n,q,r].join(",")!==[sector[i].n,sector[i].q,sector[i].rank].join(",")))throw Error("independent original tests disagree");
if(JSON.stringify(sector.map(x=>x.rank))!=="[70,646,2278]")throw Error("original exact ranks");
console.log(JSON.stringify({reverseWeightSlices:reverse.cases.length,reverseCheckedColumns:reverse.cases.reduce((a,r)=>a+r[3],0),offRangeControl:adverse,sector,unfactored}));