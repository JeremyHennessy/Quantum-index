import assert from 'node:assert/strict';
// No projective chart or standard monomial basis. This uses six-slot coefficients
// of genuine three-channel Clebsch--Gordan singlets over the indicated prime.
const P=8191, mod=x=>(x%P+P)%P;
function pw(x,e){let r=1;for(;e;e>>=1,x=mod(x*x))if(e&1)r=mod(r*x);return r;}
const fac=[1];for(let i=1;i<=100;i++)fac[i]=mod(fac[i-1]*i);
const inv=fac.map(x=>pw(x,P-2));
const C=(n,k)=>k<0||k>n?0:mod(mod(fac[n]*inv[k])*inv[n-k]);
const fall=(n,k)=>k<0||k>n?0:mod(fac[n]*inv[n-k]);
const cross=(a,b)=>a[0]===b[0]||a[0]===b[1]||a[1]===b[0]||a[1]===b[1];
const all=[0,1,2,3,4,5];
function channels(d,pairs,m){
 const mx=pairs.map(([i,j])=>Math.min(d[i],d[j]));
 const out=[];
 for(let r=m[0];r<=mx[0];r++)for(let s=m[1];s<=mx[1];s++)for(let t=m[2];t<=mx[2];t++){
  const J=pairs.map(([i,j],k)=>d[i]+d[j]-2*[r,s,t][k]);
  if((J[0]+J[1]+J[2])%2)continue;
  if(Math.max(...J)*2>J[0]+J[1]+J[2])continue;
  out.push({R:[r,s,t],J});
 }
 return out;
}
function rank(d,edges,choose=704){
 const allRows=[],N=d.reduce((a,b)=>a+b,0)/2;
 function walk(i,x,l){
   if(i===5){if(l>=0&&l<=d[i])allRows.push([...x,l]);return;}
   for(let k=0;k<=Math.min(l,d[i]);k++)walk(i+1,[...x,k],l-k);
 }
 walk(0,[],N);
 let seed=20261212;for(let i=0;i<Math.min(choose,allRows.length);i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const j=i+seed%(allRows.length-i);[allRows[i],allRows[j]]=[allRows[j],allRows[i]];
 }
 const rows=allRows.slice(0,choose), pvs=[], ranks=[], individual=[];
 for(const [i,j,m] of edges){
   const b=all.filter(k=>k!==i&&k!==j);
   const pairs=[[i,j],[b[0],b[1]],[b[2],b[3]]];
   const ch=channels(d,pairs,[m,0,0]);individual.push(ch.length);
   const blocks=pairs.map(([x,y])=>{
    const a=d[x],b=d[y];
    return Array.from({length:Math.min(a,b)+1},(_,r)=>{
     const J=a+b-2*r;
     return Array.from({length:(a+1)*(b+1)},(_,idx)=>{
      const rx=idx%(a+1),ry=Math.floor(idx/(a+1)),t=rx+ry-r;
      if(t<0||t>J)return [t,0];
      let ans=0;
      for(let h=0;h<=r;h++){
        const l=rx-h,ll=ry-(r-h);
        const c=mod(mod(C(r,h)*C(t,l))*mod(fall(a-r,l)*fall(b-r,ll)));
        ans=mod(ans+(h%2?-c:c));
      }
      return [t,mod(mod(ans*inv[J])*fac[J-t])];
     });
    });
   });
   for(const {R,J} of ch){
    const A=(J[0]+J[1]-J[2])/2,B=(J[1]+J[2]-J[0])/2,Cc=(J[2]+J[0]-J[1])/2;
    const center=Array.from({length:(J[0]+1)*(J[1]+1)},(_,idx)=>{
      const x=idx%(J[0]+1),y=Math.floor(idx/(J[0]+1));let s=0;
      for(let h=0;h<=A;h++){
        const j=y-A+h,k=h+Cc-x;
        const a=mod(mod(C(A,h)*C(B,j))*C(Cc,k));s=mod(s+((h+j+k)%2?-a:a));
      }
      return s;
    });
    const v=new Int32Array(rows.length);
    for(let p=0;p<rows.length;p++){
      const r=rows[p];let val=1,t0,t1;
      for(let q=0;q<3;q++){
        const [x,y]=pairs[q];
        const [t,b]=blocks[q][R[q]][r[x]+(d[x]+1)*r[y]];
        if(!b){val=0;break;}
        val=mod(val*b);if(q===0)t0=t;if(q===1)t1=t;
      }
      if(val)v[p]=mod(val*center[t0+(J[0]+1)*t1]);
    }
    for(let p=0;p<rows.length;p++){
      if(!v[p])continue;
      const u=pvs[p];
      if(u){const z=v[p];v[p]=0;for(let b=p+1;b<v.length;b++)v[b]=mod(v[b]-z*u[b]);}
      else{const iz=pw(v[p],P-2);for(let b=p;b<v.length;b++)v[b]=mod(v[b]*iz);pvs[p]=v;break;}
    }
   }
   ranks.push(pvs.filter(Boolean).length);
 }
 return {ranks,individual,rows:rows.length};
}
function upper(d,edges,nStar,center,chord){
 const one=([i,j,m])=>{const u=all.filter(x=>x!==i&&x!==j);return channels(d,[[i,j],[u[0],u[1]],[u[2],u[3]]],[m,0,0]).length;};
 function both(e,f){
  const u=all.filter(x=>!e.slice(0,2).includes(x)&&!f.slice(0,2).includes(x));
  return channels(d,[e.slice(0,2),f.slice(0,2),u],[e[2],f[2],0]).length;
 }
 let r=edges.slice(0,nStar).map(one).reduce((a,b)=>a+b,0);
 for(let u=0;u<nStar;u++)for(let v=u+1;v<nStar;v++)if(!cross(edges[u],edges[v]))r-=both(edges[u],edges[v]);
 const a=r;
 const b=center?a+one(center):a;
 if(!chord)return [a,b];
 const q=d[0]-chord[2]; // equal-label chord fixture only
 const J=both(center,chord);
 const D=((q+1)**3+q+1)/2;
 return [a,b,b+one(chord)-5*J+2*D];
}
function make(d,x,y,mXY=null,mAB=null){
 const a=x.map((s,i)=>[0,i+2,d[0]-s+1]),b=y.map((s,i)=>[1,i+2,d[1]-s+1]);
 const n=[...a,...b];if(mXY!==null)n.push([0,1,mXY]);if(mAB!==null)n.push([2,3,mAB]);
 return n;
}
const cases=[
 {d:[4,4,4,4,4,4],x:[1,1,1,1],y:[1,1,1,1],m:4,ab:4},
 {d:[9,9,9,9,9,9],x:[2,2,2,2],y:[2,2,2,2],m:8,ab:8},
 {d:[9,9,9,9,9,9],x:[3,1,2,2],y:[1,3,2,2],m:8},
 {d:[8,9,8,9,8,10],x:[3,1,2,1],y:[2,3,2,1],m:8}
];
let fixtures=[];
for(const c of cases){
  const E=make(c.d,c.x,c.y,c.m,c.ab);
  if(c.d[0]!==c.d[1]) { // gate independently before rank test
    const ex=c.d[0]+1-c.x.reduce((a,b)=>a+b,0),ey=c.d[1]+1-c.y.reduce((a,b)=>a+b,0);
    for(let i=0;i<4;i++){
      assert(E[i][2]<=c.d[i+2]&&E[i+4][2]<=c.d[i+2]);
      assert(ex>c.d[i+2]-E[i+4][2]||ey>c.d[i+2]-E[i][2]);
    }
  }
  const r=rank(c.d,E,704),up=upper(c.d,E,8,E[8],E[9]);
  const got=[r.ranks[7],r.ranks[8],...(E[9]?[r.ranks[9]]:[])];
  assert.deepEqual(got,up);
  fixtures.push({d:c.d,lengths:[c.x,c.y],monomial_rows:r.rows,ranks:got});
}

const c=cases.at(-1), E=make(c.d,c.x,c.y,c.m);
const A=[0,3],B=[1,2],sum=(w,i)=>i.reduce((s,k)=>s+w[k],0);
const t=Math.max(sum(c.x,B),sum(c.y,A));
assert(t+Math.max(sum(c.x,A),sum(c.y,B))<=c.m);
const leaf=[2,5,8], center=E[8];
const r=rank(c.d,[...E.slice(0,8),leaf,center],704);
const pairBoth=channels(c.d,[[0,1],[2,5],[3,4]],[center[2],leaf[2],0]).length;
assert.equal(r.ranks[9]-r.ranks[8],r.individual[9]-pairBoth);
const parts=E.slice(0,8).filter(x=>!cross(x,leaf));
const oneCount=e=>channels(c.d,[e.slice(0,2),leaf.slice(0,2),all.filter(i=>!e.slice(0,2).includes(i)&&!leaf.slice(0,2).includes(i))],[e[2],leaf[2],0]).length;
const triple=[];
for(let i=0;i<parts.length;i++)for(let j=i+1;j<parts.length;j++)if(!cross(parts[i],parts[j])){
 const a=parts[i],b=parts[j];
 triple.push(channels(c.d,[a.slice(0,2),b.slice(0,2),leaf.slice(0,2)],[a[2],b[2],leaf[2]]).length);
}
const knownOverlap=parts.map(oneCount).reduce((a,b)=>a+b,0)-triple.reduce((a,b)=>a+b,0);
console.log(JSON.stringify({leafRank:r.individual[8],parts:parts.map(oneCount),triple,knownOverlap,upper:r.ranks[7]+r.individual[8]-knownOverlap}));

const b=rank([3,3,3,3,3,3],make([3,3,3,3,3,3],[1,1,1,1],[1,1,1,1],3),704);
assert.deepEqual([b.ranks[7],b.ranks[8]],[20,23]);
console.log(JSON.stringify({fixtures,unequal_chord_control:{arm:r.ranks[7],with_chord:r.ranks[8],plus_center:r.ranks[9],central_dimension:r.individual[9],known_central_chord_intersection:pairBoth,center_increment:r.ranks[9]-r.ranks[8]},low_degree_lower_bound:[b.ranks[7],b.ranks[8]]}));

