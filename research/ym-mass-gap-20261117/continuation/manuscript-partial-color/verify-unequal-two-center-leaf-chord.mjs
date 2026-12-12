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

function gate(d,x,y,mn,m0){
 const [X,Y,a,b,c,e]=d,p=[a-mn,b-mn];
 if(d.reduce((t,z)=>t+z,0)%2||p.some(z=>z<0)||m0>Math.min(X,Y)||m0<=0)return null;
 const ds=d.slice(2),sx=i=>X-x[i]+1,sy=i=>Y-y[i]+1;
 if(ds.some((v,i)=>sx(i)<0||sy(i)<0||sx(i)>v||sy(i)>v))return null;
 const sum=(v,I)=>I.reduce((t,i)=>t+v[i],0),A=[0,1],B=[2,3],L=[0,1,2,3];
 const ex=X+1-sum(x,L),ey=Y+1-sum(y,L);
 if(ex<0||ey<0||ds.some((z,i)=>!(ex>z-sy(i)||ey>z-sx(i))))return null;
 const split=Math.max(sum(x,B),sum(y,A))+Math.max(sum(x,A),sum(y,B));
 if(split>m0)return null;
 function orient(i,I){
  const N=X-sum(x,I.filter(t=>t!==i)),M=Y-sum(y,I.filter(t=>t!==i));
  return [N>=p[i]+x[i]&&M>=p[i]+x[i]+y[i],M>=p[i]+y[i]&&N>=p[i]+y[i]+x[i]];
 }
 const first=orient(0,L),second=orient(1,[1,2,3]);
 if(!first.some(Boolean)||!second.some(Boolean))return null;
 const k=p[0]+p[1],T=(X+Y+k+e-c)/2,h=(X+Y+k-c-e)/2;
 if(x[2]+y[2]-2>=T-k||sx(3)+sy(3)<=T)return null;
 if(h>Math.min(x[2],y[2])&&h>Math.min(x[3],y[3]))return null;
 return {d,x,y,mn,m0,p,h,T,first,second,split,ex,ey};
}

const tests=[
 [[11,10,10,12,11,12],[3,3,2,1],[1,1,2,1],8,9],
 [[10,12,11,13,13,13],[2,1,2,1],[2,3,3,1],9,9],
];
function count(d, E) {
 const used=new Set(E.flatMap(e=>e.slice(0,2)));
 const tail=all.filter(i=>!used.has(i));
 const pairs=[...E.map(e=>e.slice(0,2))],m=E.map(e=>e[2]);
 for(let k=0;k<tail.length;k+=2){pairs.push(tail.slice(k,k+2));m.push(0);}
 return channels(d,pairs,m).length;
}
const output=[];
for(const arg of tests){
 const f=gate(...arg);
 assert(f&&f.h>0);
 assert.equal(Number(f.first[0])+Number(f.first[1]),1);
 assert.equal(Number(f.second[0])+Number(f.second[1]),1);
 assert.notEqual(f.first[0],f.second[0]);
 const [d,x,y,l,m]=arg;
 const sp=[...x.map((s,i)=>[0,i+2,d[0]+1-s]),...y.map((s,i)=>[1,i+2,d[1]+1-s])];
 const chord=[2,3,l],center=[0,1,m];
 const rest=sp.filter(e=>!cross(e,chord));
 let a=sp.reduce((z,e)=>z+count(d,[e]),0);
 for(let i=0;i<8;i++)for(let j=0;j<i;j++)if(!cross(sp[i],sp[j]))a-=count(d,[sp[i],sp[j]]);
 let overlap=rest.reduce((z,e)=>z+count(d,[e,chord]),0);
 for(let i=0;i<4;i++)for(let j=0;j<i;j++)if(!cross(rest[i],rest[j]))overlap-=count(d,[rest[i],rest[j],chord]);
 const c0=count(d,[center]),l0=count(d,[chord]),shared=count(d,[center,chord]);
 const got=rank(d,[...sp,chord,center],704);
 assert.deepEqual([got.ranks[7],got.ranks[8],got.ranks[9]],[a,a+l0-overlap,a+l0-overlap+c0-shared]);
 output.push({d,rank:[got.ranks[7],got.ranks[8],got.ranks[9]],rows:got.rows,chord:l0,overlap,center:c0,shared,h:f.h,orders:[f.first,f.second]});
}
assert.equal(gate([8,9,8,10,8,9],[3,1,1,2],[2,1,2,3],8,8),null);
// Independent direct raising matrices E_u^s on the entire bidegree.
function raising(p,N,s){
 const dim=(p+1)*(N+1), nr=N-s+1;
 const piv=[];
 for(let a=0;a<=p;a++)for(let b=0;b<=N;b++){
  const col=new Int32Array((p+s+1)*nr);
  for(let k=0;k<=s;k++)if(k<=b&&s-k<=N-b){
    const t=(a+k)*nr+b-k;
    col[t]=mod(mod(C(s,k)*fall(b,k))*fall(N-b,s-k));
  }
  for(let v=0;v<col.length;v++)if(col[v]){
   if(!piv[v]){const z=pw(col[v],P-2);for(let i=v;i<col.length;i++)col[i]=mod(col[i]*z);piv[v]=col;break;}
   const z=col[v];for(let i=v;i<col.length;i++)col[i]=mod(col[i]-z*piv[v][i]);
  }
 }
 return [piv.filter(Boolean).length,dim];
}
let paid=0,minus=0;
for(let p=0;p<=7;p++)for(let s=1;s<=5;s++)for(let N=s;N<=p+s+3;N++){
 const [r,dim]=raising(p,N,s);
 if(N>=p+s){assert.equal(r,dim);paid++;}
 else{assert(r<dim);minus++;}
}
console.log(JSON.stringify({fixtures:output,raising:{injective:paid,shortfall:minus}}));
