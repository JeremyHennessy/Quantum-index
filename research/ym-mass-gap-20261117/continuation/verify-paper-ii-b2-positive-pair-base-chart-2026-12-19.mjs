// Three-point-chart exact ranks over F5 and F7. Node, no dependencies.
function verify(console){
const J=[0,1,2,3,4,5],pairs=L=>L.flatMap((a,i)=>L.slice(i+1).map(b=>[a,b]));
const bx=[0,1,2,4,5],ex=[3,6,7,8,9],coef=[[1,-1,1,0,0],[-1,0,0,-1,1],[-1,1,-1,-1,1],[-1,0,-1,0,1],[1,-1,0,1,0]];
for(const p of [5,7]){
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
    for(let a=0;a<=N;a++)R.push(prod([[i,j,N],[u,v,a],[w,z,a],[u,w,N-a],[v,z,N-a]],p));
    for(const a of L)for(const b of L.filter(x=>x>=a)){
      const s=[ [i,j,N-1],[i,a,1],[j,b,1] ], ds=L.map(x=>N-Number(x===a)-Number(x===b));
      for(const [e,f,g,h] of ms){const d=(ds[L.indexOf(e)]+ds[L.indexOf(f)]-ds[L.indexOf(g)]-ds[L.indexOf(h)])/2;
        if(d>0)s.push([e,f,d]);if(d<0)s.push([g,h,-d]);}
      const n=N-(a===b?2:1);
      for(let k=0;k<=n;k++){
       const rows=[...s,[u,v,k],[w,z,k],[u,w,n-k],[v,z,n-k]];
       if(J.some(j=>rows.reduce((d,[x,y,k])=>d+Number(x===j||y===j)*k,0)!==N))throw Error("grade");
       P.push(prod(rows,p));
      }
    }
 }
 for(const [i,j] of pairs(J.slice(1))){
   const A=[0,i,j],V=J.filter(x=>!A.includes(x));
   const tri=d=>[...pairs(A),...pairs(V)].map(([a,b])=>[a,b,d]);
   F0.push(prod(tri(1),p*p));Fp.push(prod(tri(p),p*p));
   U.push(prod(tri(p),p));
   for(const a of A)for(const b of V){const [x,y]=A.filter(t=>t!==a),[z,w]=V.filter(t=>t!==b);
     U.push(prod([...tri(p-1),[x,y,2],[z,w,2],[a,b,2]],p));}
 }
 const W=ex.map((j,i)=>{
 const rel=F=>{const r=new Map(F[j]);for(const [u,c] of coef[i].entries())for(const [k,x] of F[bx[u]])set(r,k,-c*x,p*p);return r};
 if(rel(F0).size)throw Error("base relation");
 const r=rel(Fp);for(const[k,v]of r){if(v%p)throw Error("not divisible");r.set(k,v/p);}return r;
 });
 const rank=(rows,flip)=>{
   const ks=[...new Set([...rows,...W].flatMap(row=>[...row.keys()]))];
   ks.sort((a,b)=>flip?b-a:a-b);
   const map=new Map(ks.map((x,i)=>[x,i])), pivs=Array(ks.length).fill(null), v=new Uint8Array(ks.length);
   let dim=0;
   const table=Array.from({length:p},(_,a)=>Array.from({length:p},(_,b)=>(p*p-a*b)%p));
   const add=r=>{
     let min=ks.length,max=-1;
     for(const [k,g] of r){const key=map.get(k);v[key]=g;min=Math.min(min,key);max=Math.max(max,key);}
     for(let i=min;i<=max;i++){
       const a=v[i];if(!a)continue;
       const rr=pivs[i];
       if(rr===null){
          const kk=[],cc=[],invA=inv[a];
          for(let j=i+1;j<=max;j++)if(v[j]){kk.push(j);cc.push(v[j]*invA%p);}
          pivs[i]=[Int32Array.from(kk),Uint8Array.from(cc),kk.at(-1)??i];
          v.fill(0,i,max+1);++dim;return;
       } 
       v[i]=0;
       const [kk,cc,last]=rr,ta=table[a];max=Math.max(max,last);
       for(let j=0;j<kk.length;j++){const k=kk[j],b=v[k]+ta[cc[j]];v[k]=b>=p?b-p:b;}
     }
   };
   rows.forEach(add);const a=dim;W.forEach(add);
   return [a,dim,ks.length];
 };

 const result=[];
 for(const flip of [false,true])result.push({p,flip,prior:rank([...R,...U],flip),newPairOnly:rank([...R,...P,...Fp.map(r=>new Map([...r].map(([k,v])=>[k,v%p]).filter(([,v])=>v)))],flip),joint:rank([...R,...P,...U],flip)});
 console.log(JSON.stringify(result));
}
}
const actual=[];
verify({log:x=>actual.push(JSON.parse(x))});
if(JSON.stringify(actual)!=="[[{\"p\":5,\"flip\":false,\"prior\":[225,230,859],\"newPairOnly\":[420,420,811],\"joint\":[510,510,859]},{\"p\":5,\"flip\":true,\"prior\":[225,230,859],\"newPairOnly\":[420,420,811],\"joint\":[510,510,859]}],[{\"p\":7,\"flip\":false,\"prior\":[285,290,2071],\"newPairOnly\":[660,665,1975],\"joint\":[750,755,2071]},{\"p\":7,\"flip\":true,\"prior\":[285,290,2071],\"newPairOnly\":[660,665,1975],\"joint\":[750,755,2071]}]]")throw Error("rank fixture mismatch");
console.log(JSON.stringify(actual));
