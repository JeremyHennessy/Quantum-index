const yes=(x,m)=>{if(!x)throw Error(m)};
const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
const all=E.flatMap((e,i)=>[[i]]), M=[[],...all];
const dis=(e,f)=>!E[e].some(v=>E[f].includes(v));
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(dis(i,j)){
 M.push([i,j]);for(let k=j+1;k<E.length;k++)if(dis(i,k)&&dis(j,k))M.push([i,j,k]);
}
yes(JSON.stringify([0,1,2,3].map(k=>M.filter(m=>m.length===k).length))==='[1,11,22,4]',"graph");
const G=[[0,1,2,3,4,5],[1,0,2,3,4,5],[0,1,2,4,3,5],[1,0,2,4,3,5]];
const sorted=x=>x.slice().sort((a,b)=>a-b), same=(a,b)=>String(a)===String(b), parity=n=>n%2?-1:1, key=x=>x.join(',');
function map(m,g,p){
 const m2=m.map(e=>E.findIndex(f=>same(f,sorted(E[e].map(x=>g[x])))));
 yes(m2.every(x=>x>=0),"not graph automorphism");
 const swap=m2.reduce((s,x,i)=>s+m2.slice(i+1).filter(y=>y<x).length,0);
 const reverse=m.reduce((s,e)=>s+(g[E[e][0]]>g[E[e][1]]?p[e]:0),0);
 return [sorted(m2),parity(swap+reverse)];
}
function chars(ds, g){
 let ys=new Map([[0,1n]]), seen=new Set();
 for(let i=0;i<6;i++)if(!seen.has(i)){
  let j=i,l=0;do{yes(ds[j]===ds[i],"residual weight not fixed");seen.add(j);l++;j=g[j]}while(j!==i);
  let z=new Map();for(const [k,t] of ys)for(let h=-ds[i];h<=ds[i];h+=2){const w=k+h*l;z.set(w,(z.get(w)||0n)+t);}
  ys=z;
 }
 return (ys.get(0)||0n)-(ys.get(2)||0n);
}
const weights=(D,m,p)=>{const r=D.slice();for(const e of m)for(const i of E[e])r[i]-=p[e];return r;};
function CG(D,m){
 const seen=new Set(m.flatMap(e=>E[e])), rest=Array.from({length:6},(_,i)=>i).filter(i=>!seen.has(i));
 const pairs=m.map(i=>E[i]);for(let i=0;i<rest.length;i+=2)pairs.push(rest.slice(i,i+2));
 const lists=pairs.map(([i,j])=>Array.from({length:Math.min(D[i],D[j])+1},(_,r)=>D[i]+D[j]-2*r));
 let n=0n;
 for(const a of lists[0])for(const b of lists[1])for(const c of lists[2])if((a+b+c)%2===0&&2*Math.max(a,b,c)<=a+b+c)n++;
 return n;
}
let missingBracket=0,equiv=0, support=0, independent=0, admissions=0;const examples=[];
for(let q=1;q<=5;q++)for(let z=0;z<=7;z+=1)for(let d=0;d<=q;d+=1)for(let ep=0;ep<=q;ep+=1){
 const n=8*q+z;if(n<Math.max(7*q+6-2*d,6*q+Math.max(d,ep)+4))continue;
 const D=[n,n,n+2*d,n,n,n+2*ep], p=E.map(([i,j])=>(D[i]+D[j]-2*q)/2);
 const cs=G.map(g=>M.reduce((r,m)=>{const [f,sign]=map(m,g,p);if(!same(f,m))return r;return r+BigInt(parity(m.length)*sign)*chars(weights(D,m,p),g);},0n));
 const c=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([u,v])=>{const n=cs[0]+BigInt(u)*cs[1]+BigInt(v)*cs[2]+BigInt(u*v)*cs[3];yes(n%4n===0n&&n>=0n,"invalid character");return Number(n/4n);});
 if(q<=2&&z%2===0){
   for(const m of M){const Dm=weights(D,m,p);yes(CG(Dm,m)===chars(Dm,G[0]),"CG and weight count differ");independent++;}
   for(const m of M){
    const s=m.reduce((t,e)=>t+e,0), dd=new Map();
    for(let i=0;i<m.length;i++)for(let j=0;j<m.length-1;j++){
      const w=m.filter((_,k)=>k!==i), id=key(w.filter((_,k)=>k!==j));
      dd.set(id,(dd.get(id)||0)+parity(i+j));
    }
    yes([...dd.values()].every(x=>x===0),"boundary square");
    for(const g of G){
      const [f,k]=map(m,g,p);
      for(let j=0;j<m.length;j++){
        const e=m[j], [u,v]=map(m.filter((_,i)=>i!==j),g,p);
        const index=f.findIndex((_,l)=>same(f.filter((_,i)=>i!==l),u));
        const bracketUnit=g[E[e][0]]>g[E[e][1]]?parity(p[e]):1;
        if(parity(index)*k!==parity(j)*v)missingBracket++;
        yes(index>=0&&parity(index)*k===parity(j)*v*bracketUnit,"equivariant boundary orientation");equiv++;
      }
    }
   }
 }
 for(const m of M)for(const e of m)for(const f of m)if(e!==f)yes(dis(e,f),"matching support");
 support+=M.length;admissions++;
 if((q===1&&z===3&&d===1&&ep===1)||(q===2&&z===5&&d===0&&ep===0))examples.push({q,z,d,ep,total:c.reduce((a,b)=>a+b,0),sectors:c});
}
yes(examples.some(x=>same(x.sectors,[173,160,153,141])),"independent earlier literal rank");
console.log(JSON.stringify({admissions,equivariantBoundaryChecks:equiv,missingBracket,clebschChecks:independent,support,examples}));
