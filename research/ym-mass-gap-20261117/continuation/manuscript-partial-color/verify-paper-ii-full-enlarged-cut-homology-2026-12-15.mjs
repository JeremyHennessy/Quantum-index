
const P=65521, mod=x=>((x%P)+P)%P;
const inv=x=>{let y=1;for(let m=P-2;m;m>>=1,x=x*x%P)if(m&1)y=y*x%P;return y;};
const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
let d=[8,8,8,8,10,10]; const B=32**4;
for(let i=2;i*i<=P;i++)if(P%i===0)throw Error('modulus not prime');
function dim(ds){let q=new Map([[0,1]]);for(const x of ds){const b=new Map();for(const [u,v] of q)for(let w=-x;w<=x;w+=2)b.set(u+w,(b.get(u+w)||0)+v);q=b;}return (q.get(0)||0)-(q.get(2)||0);}
function bases(d){
 if(d.some(x=>x<0)||d.reduce((a,b)=>a+b,0)%2)return [];
 const s=d.reduce((a,b)=>a+b,0)/2,out=[],t=[];
 function rec(i,l){
   if(i===6){if(l)return;const a=[],b=[]; for(let j=0;j<6;j++){for(let k=0;k<t[j];k++)a.push(j); for(let k=t[j];k<d[j];k++)b.push(j);}
     if(a.some((x,j)=>x>=b[j]))return;
     const m=[];for(let j=0;j<a.length;j++){m.push([a[j],b[j]]);}out.push(m);return;}
   for(let c=0;c<=Math.min(l,d[i]);c++){t[i]=c;rec(i+1,l-c);}
 }
 rec(0,s);if(out.length!==dim(d))throw Error('independent CG dimension disagreement '+d);return out;
}
function expand(f){
 let p=new Map([[0,1]]);
 for(const [a,b] of f){
   if(b===1)continue;
   if(a===0)p=new Map([...p].map(([k,v])=>[k+32**(b-2),v]));
   else if(a===1)p=new Map([...p].map(([k,v])=>[k,mod(-v)]));
   else {const q=new Map(); for(const[k,v]of p){const l=k+32**(a-2),r=k+32**(b-2);q.set(l,mod((q.get(l)||0)-v));q.set(r,mod((q.get(r)||0)+v));}p=new Map([...q].filter(x=>x[1]));}
 }
 return p;
}
function rank(cols){
 const jets=new Map();
 for(const v of cols){while(v.size){
    let k=Infinity;for(const x of v.keys())if(x<k)k=x;
    const c=v.get(k),u=jets.get(k);
    if(!u){const r=inv(c);for(const [i,a] of v)v.set(i,mod(a*r));jets.set(k,v);break;}
    for(const [i,a] of u){const b=mod((v.get(i)||0)-c*a);if(b)v.set(i,b);else v.delete(i);}
 }}
 return jets.size;
}
function spaces(k,J=E.map((_,i)=>i)){
 const pow=E.map(([a,b])=>Math.max(0,Math.ceil((d[a]+d[b]-k)/2)));
 function bin(es){const res=d.slice(),f=[];for(const i of es){const [a,b]=E[i];res[a]-=pow[i];res[b]-=pow[i];for(let h=0;h<pow[i];h++)f.push([a,b]);}
 return bases(res).map(m=>expand([...m,...f]));}
 const singles=J.map(i=>bin([i])), pairs=[];
 const r1=rank(singles.flat().map(v=>new Map(v)));
 for(let i=0;i<J.length;i++)for(let j=i+1;j<J.length;j++)
 for(const col of bin([J[i],J[j]])){
   const x=new Map();
   for(const [k,v] of col){x.set(i*B+k,v);x.set(j*B+k,mod(-v));}
   pairs.push(x);
 }
 const c1=singles.flat().length, c2=pairs.length,r2=rank(pairs);
 return {k,J,c1,c2,r1,r2,h1Upper:c1-r1-r2};
}

function make(k,depth){
 const pow=E.map(([a,b])=>Math.max(0,Math.ceil((d[a]+d[b]-k)/2)));
 const Cs=[[[]]]; for(let l=1;l<=depth;l++){const C=[];for(const x of Cs[l-1])for(let i=(x.at(-1)??-1)+1;i<E.length;i++)C.push([...x,i]);Cs.push(C);}
 function bin(es){const res=d.slice(),f=[];for(const i of es){const [a,b]=E[i];res[a]-=pow[i];res[b]-=pow[i];for(let h=0;h<pow[i];h++)f.push([a,b]);}
 return bases(res).map(m=>expand([...m,...f]));}
 let info=[];
 for(let l=0;l<=depth;l++){
  let size=0;const bs=new Map(Cs[Math.max(0,l-1)].map((e,j)=>[e.join(),j]));let all=[];
  for(const j of Cs[l])for(const p of bin(j)){size++;if(l===0)continue;
    const col=new Map();
    j.forEach((_,i)=>{const b=bs.get(j.filter((_,w)=>i!==w).join())*B;for(const[k,v]of p)col.set(b+k,i%2?mod(-v):v);});all.push(col);
  }
  if(l===2&&k===6&&d[2]===8){
    const witness=new Map();const G=[[2,3],[4,5]], As=[[0,1],[4,5]],Bs=[[0,4],[1,5]],Ds=[[0,5],[1,4]];
    const mul=(X,n)=>Array.from({length:n},()=>X).flat();
    const coeff=[];
    for(let i=0;i<=8;i++){let s=0;for(const [j,v]of [[0,3],[1,6],[2,5]]){const h=i-j;if(h>=0&&h<=6)s+=v*[1,-6,15,-20,15,-6,1][h];}coeff.push(s);}
    if(coeff[3]!==0||coeff[4]!==0)throw Error('middle');
    const add=(slot,p,v)=>{for(const [k,a]of p){const id=slot*B+k,n=mod((witness.get(id)||0)+v*a);if(n)witness.set(id,n);else witness.delete(id);}};
    for(let i=0;i<=8;i++)if(coeff[i])add(i>=5?10:2,expand([...mul(G.slice(0,1),8),...G.slice(1),...G.slice(1),...mul(As,i),...mul(Bs,8-i)]),coeff[i]);
    for(const [j,v] of [[0,3],[1,6],[2,5]])add(3,expand([...mul(G.slice(0,1),8),...G.slice(1),...G.slice(1),...mul(Ds,6),...mul(As,j),...mul(Bs,2-j)]),-v);
    const aug=new Map(); for(const [k,v] of witness){let key=k%B,n=mod((aug.get(key)||0)+v);if(n)aug.set(key,n);else aug.delete(key);}
    if(aug.size)throw Error('not a cycle');
    const r=rank(all.map(m=>new Map(m)));info.push([size,r,rank([...all,witness])]);
  }else info.push([size,l?rank(all):0]);
 }
 return info;
}

const results=[];const expected=[
  [[[433,0],[743,432],[323,283],[40,40],[0,0]],[[433,0],[1278,433],[835,727,727],[108,108],[0,0]]],
  [[[433,0],[731,431],[318,278],[40,40],[0,0]],[[433,0],[1263,433],[828,720],[108,108],[0,0]]]
];
for (const [i,degrees] of [[0,[8,8,8,8,10,10]],[1,[8,8,10,8,8,10]]]){
 d=degrees;for(const [j,k] of [[0,4],[1,6]]){let a=make(k,4);
  if(JSON.stringify(a)!==JSON.stringify(expected[i][j]))throw Error('rank disagreement '+JSON.stringify(a));
  const [[c0],[c1,r1],[c2,r2],[c3,r3],[c4]]=a;
  if(c3!==r3||c4!==0||r2!==c2-c3)throw Error('higher ranks not closed');
  results.push({degrees,k,dimensions:[c0,c1,c2,c3,c4],modularRanks:[r1,r2,r3],h1:[c1-c0-r2,c1-r1-r2]});
 }
}
console.log(JSON.stringify(results));
