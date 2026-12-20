// All literal invariant multipliers, not an ambient polynomial-ideal rank.
export function census(p,d=1,m=p,exponent=2){
 const n=m+d,B=n+1,pw=Array.from({length:6},(_,i)=>B**i),labels=[0,1,2,3,4,5];
 const pairs=labels.flatMap(i=>labels.slice(i+1).map(j=>[i,j]));
 const match=(v)=>v.length===0?[[]]:v.slice(1).flatMap(j=>match(v.filter(x=>x!==j&&x!==v[0])).map(w=>[[v[0],j],...w]));
 const M=match(labels),factors=Array.from({length:m+1},(_,a)=>{let b=1;for(let k=1;k<=a;k++)b=b*(m+1-k)/k;return ((m-a)%2?-1:1)*Math.round(b)});
 const encode=t=>t.reduce((s,x,i)=>s+x*pw[i],0),inv=a=>{let b=1;while(a*b%p!==1)b++;return b};
 const norm=x=>(x%p+p)%p;
 const add=(map,k,v)=>{const a=(map.get(k)||0)+v;if(!Number.isSafeInteger(a))throw Error("coefficient overflow");if(a)map.set(k,a);else map.delete(k)};
 function mul(poly,i,j,pow=1){const t=new Map();for(const [k,v] of poly)if(pow===1){add(t,k+pw[i],v);add(t,k+pw[j],-v)}else for(let a=0;a<=m;a++)add(t,k+a*pw[i]+(m-a)*pw[j],v*factors[a]);return t}
 function tableaux(deg){
    const out=[],t=[];
    function f(i,A,C){ if(i===6){if(A===C)out.push(t.slice());return}
       for(let q=0;q<=deg[i];q++){let u=C+deg[i]-q;if(u<=A){t[i]=q;f(i+1,A+q,u)}}
    }
    f(0,0,0);return out;
 }
 const basis=tableaux(labels.map(()=>n)),rows=basis.map(encode);
 const ruler=new Map(rows.map((v,i)=>[v,i]));
 if(ruler.size!==rows.length)throw Error("ambiguous ambient basis");
 const pivots=[];
 let nz=0,eliminations=0;
 function push(poly){
    const col=new Map();
    for(const [k,c] of poly){const i=ruler.get(k),v=norm(c);if(v&&i!==undefined)col.set(i,v)}
    while(col.size){
       let i=Infinity;for(const k of col.keys())if(k<i)i=k;
       const [a,u]=[col.get(i),pivots[i]];
       if(!u){const j=inv(a);for(const [r,b] of col)col.set(r,norm(b*j));pivots[i]=col;nz++;return true;}
       for(const [r,b] of u){const v=norm((col.get(r)||0)-a*b);if(v)col.set(r,v);else col.delete(r)}
       eliminations++;
    }
    return false;
 }
 let generators=0;const full=[];
 for(const [i,j] of pairs){
    const deg=labels.map(k=>i===k||j===k?d:n);
    for(const T of tableaux(deg)){
       const top=[],bottom=[];for(const u of labels){for(let v=0;v<T[u];v++)top.push(u);for(let v=T[u];v<deg[u];v++)bottom.push(u);}
       let poly=new Map([[0,1]]);
       for(let k=0;k<top.length;k++)poly=mul(poly,top[k],bottom[k]);
       const targ=new Map;for(const [k,v] of poly){add(targ,k+m*pw[i],v);add(targ,k+m*pw[j],-v);}
       push(targ);if(p===3&&m===9)full.push(mul(poly,i,j,m));generators++;
    }
 }
 const rank=nz,Pf=new Map();
 for(const P of M){
    const a=P.flat();let s=1;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(a[i]>a[j])s=-s;
    let poly=new Map([[0,s]]);for(const [i,j] of P)poly=mul(poly,i,j,m);
    for(const [k,v] of poly)add(Pf,k,v);
 }
 for(const [k,v] of Pf){if(v%(p**exponent))throw Error("nonintegral Pfaffian");Pf.set(k,v/(p**exponent))}
 const targets=d===0?[[]]:M;if(d>1)throw Error("fixture restricted to d≤1");
 const polys=targets.map(P=>P.reduce((t,[i,j])=>mul(t,i,j),Pf));
 const namedNonzero=polys.map(t=>{const c=pivots.slice(),r=nz;let found=push(t);pivots.length=0;for(const i of Object.keys(c))pivots[i]=c[i];nz=r;return found});
 for(const t of polys)push(t);
 const local=p===3&&m===9?[4,5,6].map(k=>{
 const a=localCheck(full,[],ruler,p,k).rank;
 const b=localCheck(full.concat(polys),[],ruler,p,k).rank;
 const c=localCheck(full.concat(polys.map(t=>new Map(Array.from(t,([i,x])=>[i,3*x])))),[],ruler,p,k).rank;
 const size=r=>r.reduce((x,y,i)=>x+(k-i)*y,0);
 return {k,base:a,withT:b,with3T:c,logSize:size(b)-size(a),logTriple:size(c)-size(a)};
}):[];
 return {local,p,m,exponent,d,n,ambient:rows.length,generators,rank,augmented:nz,gain:nz-rank,namedNonzero:namedNonzero.filter(Boolean).length,dividedTerms:Pf.size,eliminations};
}

function localCheck(full, targets, ruler, p, k){
 let q=p**k;
 const mod=x=>(x%q+q)%q;
 function column(poly,factor){
    const w=new Map();
    for(const [k,v] of poly){const i=ruler.get(k),a=mod(factor*v);if(i!==undefined&&a)w.set(i,a)}
    return w;
 }
 let A=full.map(x=>column(x,1)),T=[1,p,p*p].flatMap(u=>targets.map(x=>column(x,u)));
 const dead=Array(T.length).fill(false), r=[];
 for(let stage=0;stage<k;stage++){
    const piv=new Map(),rest=[];
    const eliminate=x=>{
      // Row-echelon sequence visited in numerical order and never inserts an earlier coefficient.
      for(const [i,v] of piv){const a=x.get(i)||0;if(!a)continue;for(const [j,b] of v){const c=mod((x.get(j)||0)-a*b);if(c)x.set(j,c);else x.delete(j)}}
    };
    // Global row sweep independently of input ordering.
    let num=0;
    for(let i=0;i<ruler.size;i++){
       const at=A.findIndex(x=>(x.get(i)||0)%p!==0);if(at<0)continue;
       const [x]=A.splice(at,1);const a=x.get(i);let u=1;while(a*u%q!==1)u++;
       for(const [j,b] of x)x.set(j,mod(b*u));
       for(const y of A){const mult=y.get(i)||0;if(!mult)continue;for(const [j,b] of x){const c=mod((y.get(j)||0)-mult*b);if(c)y.set(j,c);else y.delete(j)}}
       piv.set(i,x);num++;
    }
    r.push(num);
    T.forEach((x,i)=>{if(dead[i])return;eliminate(x);if(stage+1===k?x.size>0:[...x.values()].some(v=>v%p)){dead[i]=true;x.clear();}});
    if(stage+1<k){
       for(const x of [...A,...T])for(const [i,v] of x){if(v%p)throw Error("nondivisible local row");x.set(i,v/p)}
       q/=p;
    }
 }
 return {rank:r,members:dead.reduce((v,x,i)=>(v[Math.floor(i/targets.length)]+=Number(!x),v),[0,0,0])};
}


for(const d of [0,1])console.log(JSON.stringify(census(3,d,9,3)));