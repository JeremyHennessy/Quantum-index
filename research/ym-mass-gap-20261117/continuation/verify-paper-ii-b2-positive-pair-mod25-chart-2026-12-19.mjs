// Three-point-chart modulus-25 unit and nonunit ranks. Node, no dependencies.
function verify(console){
const J=[0,1,2,3,4,5],pairs=L=>L.flatMap((a,i)=>L.slice(i+1).map(b=>[a,b]));
const bx=[0,1,2,4,5],ex=[3,6,7,8,9],coef=[[1,-1,1,0,0],[-1,0,0,-1,1],[-1,1,-1,-1,1],[-1,0,-1,0,1],[1,-1,0,1,0]];
for(const p of [5]){
 const N=2*p,B=N+1, X=[0,0,0,1,B,B*B],unit=new Map([[0,1]]);
 const inv=Array.from({length:p},(_,a)=>Array.from({length:p},(_,b)=>b).find(b=>a*b%p===1)||0);
 const set=(z,k,v,M)=>{const w=((z.get(k)||0)+v)%M;w?z.set(k,(w+M)%M):z.delete(k)};
 const prod=(columns,M)=>{let f=unit;
  for(const [a,b,n] of columns){
   let u=a,v=b,sgn=1;if(u>v){[u,v]=[v,u];sgn=-1;}
   let terms=u===0?[[0,sgn]]:u===1?[[X[v],-sgn]]:
             [[X[u],sgn],[X[v],-sgn]];
   for(let i=0;i<n;i++){const z=new Map;for(const [k,c] of f)for(const [d,m] of terms)set(z,k+d,c*m,M);f=z;}
  }return f;
 };
 const R=[],P=[],U=[],F0=[],Fp=[];
 for(const [i,j] of pairs(J)){
    const L=J.filter(k=>k!==i&&k!==j),[u,v,w,z]=L,ms=[[u,v,w,z],[u,w,v,z],[u,z,v,w]];
    for(let a=0;a<=N;a++)R.push(prod([[i,j,N],[u,v,a],[w,z,a],[u,w,N-a],[v,z,N-a]],p*p));
    for(const a of L)for(const b of L.filter(x=>x>=a)){
      const s=[ [i,j,N-1],[i,a,1],[j,b,1] ], ds=L.map(x=>N-Number(x===a)-Number(x===b));
      for(const [e,f,g,h] of ms){const d=(ds[L.indexOf(e)]+ds[L.indexOf(f)]-ds[L.indexOf(g)]-ds[L.indexOf(h)])/2;
        if(d>0)s.push([e,f,d]);if(d<0)s.push([g,h,-d]);}
      const n=N-(a===b?2:1);
      for(let k=0;k<=n;k++){
       const rows=[...s,[u,v,k],[w,z,k],[u,w,n-k],[v,z,n-k]];
       if(J.some(j=>rows.reduce((d,[x,y,k])=>d+Number(x===j||y===j)*k,0)!==N))throw Error("grade");
       P.push(prod(rows,p*p));
      }
    }
 }
 for(const [i,j] of pairs(J.slice(1))){
   const A=[0,i,j],V=J.filter(x=>!A.includes(x));
   const tri=d=>[...pairs(A),...pairs(V)].map(([a,b])=>[a,b,d]);
   F0.push(prod(tri(1),p**3));Fp.push(prod(tri(p),p**3));
   U.push(prod(tri(p),p*p));
   for(const a of A)for(const b of V){const [x,y]=A.filter(t=>t!==a),[z,w]=V.filter(t=>t!==b);
     U.push(prod([...tri(p-1),[x,y,2],[z,w,2],[a,b,2]],p*p));}
 }
 const W=ex.map((j,i)=>{
 const rel=F=>{const r=new Map(F[j]);for(const [u,c] of coef[i].entries())for(const [k,x] of F[bx[u]])set(r,k,-c*x,p**3);return r};
 if(rel(F0).size)throw Error("base relation");
 const r=rel(Fp);for(const[k,v]of r){if(v%p)throw Error("not divisible");r.set(k,v/p);}return r;
 });

const M=p*p;
const rank2=(rows,flip)=>{
 const ks=[...new Set([...rows,...W].flatMap(row=>[...row.keys()]))].sort((a,b)=>flip?b-a:a-b);
 const map=new Map(ks.map((x,i)=>[x,i])), pivs=[], deferred=[];
 const v=new Uint8Array(ks.length), mod=Array.from({length:M},(_,a)=>Array.from({length:M},(_,b)=>(M*M-a*b)%M));
 const inv=Array.from({length:M},(_,a)=>Array.from({length:M},(_,b)=>b).find(b=>a*b%M===1)||0);
 const load=r=>{v.fill(0);for(const [k,w] of r)v[map.get(k)]=w};
 const reduce=(from=0)=>{for(let j=from;j<pivs.length;j++){
    const [i,kk,cc]=pivs[j],a=v[i];if(!a)continue;
    const t=mod[a];v[i]=0;
    for(let k=0;k<kk.length;k++){const l=kk[k],b=v[l]+t[cc[k]];v[l]=b>=M?b-M:b;}
 }};
 const pack=(skip,scale)=>{const kk=[],cc=[];for(let j=0;j<v.length;j++)if(v[j]&&j!==skip){kk.push(j);cc.push(v[j]*scale%M);}return [Int32Array.from(kk),Uint8Array.from(cc)]};
 rows.forEach(r=>{
   load(r);reduce();
   const i=v.findIndex(x=>x%p!==0);
   if(i<0){const rr=pack(-1,1);if(rr[0].length)deferred.push([...rr,pivs.length]);return;}
   pivs.push([i,...pack(i,inv[v[i]])]);
 });
 const small=Array(v.length).fill(null);
 let sub=0;
 const finish=()=>{
   for(let i=0;i<v.length;i++){if(v[i]%p)throw Error("not divisible");v[i]/=p;}
   for(let i=0;i<v.length;i++){
     const b=v[i];if(!b)continue;
     if(small[i]===null){
       const inv=Array.from({length:p},(_,a)=>a).find(a=>a*b%p===1);
       small[i]=pack(i,1).map((a,j)=>j===1?a.map(x=>x*inv%p):a);
       ++sub;return;
     }
     const [kk,cc]=small[i];
     for(let j=0;j<kk.length;j++)v[kk[j]]=(p*p+v[kk[j]]-b*cc[j])%p;
     v[i]=0;
   }
 };
 for(const [kk,cc,from] of deferred){
   v.fill(0);for(let i=0;i<kk.length;i++)v[kk[i]]=cc[i]; reduce(from);finish();
 }
 const before=sub;
 for(const w of W){load(w);reduce();finish();}
 return [pivs.length,before,sub];
};
for(const flip of [false,true]){
 console.log(JSON.stringify({p,flip, joint:rank2([...R,...P,...U],flip),
 pair:rank2([...R,...P,...Fp.map(r=>new Map([...r].map(([k,v])=>[k,v%(p*p)]).filter(([,v])=>v)))],flip)}));
}
}
}
const actual=[];
verify({log:x=>actual.push(JSON.parse(x))});
if(JSON.stringify(actual)!=="[{\"p\":5,\"flip\":false,\"joint\":[510,0,0],\"pair\":[420,0,0]},{\"p\":5,\"flip\":true,\"joint\":[510,0,0],\"pair\":[420,0,0]}]")throw Error("rank fixture mismatch");
console.log(JSON.stringify(actual));
