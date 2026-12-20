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
 const local=p===3&&m===9?[1,2,3,4].map(k=>localCheck(full,polys,ruler,p,k)):[];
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

// A separate Pfaffian-vs-determinant replay and exact coefficient valuation check.
export function verifyPrimitive(){
let checks=0;const ok=(v)=>{if(!v)throw Error("primitive assertion "+checks);checks++};
const pow=(v,m)=>BigInt(v)**BigInt(m);
function choose(n,k){let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return z}
function v_p(x,p){let n=0;for(let P=BigInt(p);x%P===0n&&x!==0n;x/=P)n++;return n}
function det(A){
 let a=A.map(x=>x.slice()),last=1n,sgn=1n;
 for(let k=0;k<a.length-1;k++){
  if(a[k][k]===0n){const r=a.findIndex((v,i)=>i>k&&v[k]!==0n);if(r<0)return 0n;[a[k],a[r]]=[a[r],a[k]];sgn=-sgn}
  for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++){const v=a[k][k]*a[i][j]-a[i][k]*a[k][j];ok(v%last===0n);a[i][j]=v/last}
  for(let i=k+1;i<a.length;i++)a[i][k]=0n;
  last=a[k][k];
 }
 return sgn*a.at(-1).at(-1);
}
function pf(A,ids){
 if(!ids.length)return 1n;
 let out=0n;for(let j=1;j<ids.length;j++){
  const sub=ids.filter((_,i)=>i!==0&&i!==j);
  out+=(j%2?1n:-1n)*A[ids[0]][ids[j]]*pf(A,sub);
 }
 return out;
}
function modes(m,s,j=0){if(s===0)return [[]];return Array.from({length:Math.max(0,(m+1)/2-j)},(_,i)=>i+j).flatMap(k=>modes(m,s-1,k+1).map(x=>[k,...x]))}
function coeff(m,k){return (k%2?-1n:1n)*choose(m,k)}
function rmod(x,p){const P=BigInt(p);return (x%P+P)%P}
for(const [p,ell,s] of [[3,1,3],[3,2,3],[3,3,3],[3,4,4],[5,1,3],[5,1,4],[5,2,4],[7,1,3],[7,2,4],[11,1,4],[13,1,5],[17,1,5]]){
 const m=p**ell,k=(m+1)/2;
 const vals=Array.from({length:k},(_,i)=>v_p(coeff(m,i),p));
 const a=Array.from({length:2*s},(_,i)=>[i+2,1+i%2]);
 for(let i=1;i<k;i++)ok(vals[i]===ell-v_p(BigInt(i),p));
 if(k<s){ok(pf(a.map(([x,y])=>a.map(([u,v])=>pow(x*v-y*u,m))),a.map((_,i)=>i))===0n);continue}
 let t=0;while((p**t+1)/2<s)t++;
 const q=p**(ell-t),v=Array.from({length:t},(_,j)=>s-(p**j+1)/2).reduce((x,y)=>x+y,0);
 ok(vals.slice().sort((x,y)=>x-y).slice(0,s).reduce((x,y)=>x+y,0)===v);
 for(let i=0;i<k;i++)if(vals[i]<=t){
  ok(i%q===0);
  ok(rmod(coeff(m,i)/pow(p,vals[i]),p)===rmod(coeff(p**t,i/q)/pow(p,vals[i]),p));
 }
 if(m>27||s>4)continue;
 const A=a.map(([x,y])=>a.map(([u,v])=>pow(x*v-y*u,m)));
 let out=0n;
 for(const K of modes(m,s)){
   const is=K.flatMap(i=>[m-i,i]);
   const Y=a.map(([x,y])=>is.map(i=>pow(x,i)*pow(y,m-i)));
   out+=K.reduce((z,i)=>z*coeff(m,i),1n)*det(Y);
 }
 ok(pf(A,a.map((_,i)=>i))===out);
 ok(out%pow(p,v)===0n);
}
return checks;
}

if(typeof process!=="undefined"&&process.argv[1]&&import.meta.url.endsWith(process.argv[1])){
 const primitiveChecks=verifyPrimitive();if(primitiveChecks!==123311)throw Error('Unexpected primitive replay');console.log(JSON.stringify({primitiveChecks}));
 const rows=[];
 for(const p of (process.argv.includes("--full")?[3,5,7,11,13,17]:[3,5,7]))for(const d of [0,1])rows.push(p===3?census(3,d,9,3):census(p,d));
 const expected={3:[[119,119],[400,400]],5:[[59,60],[160,165]],7:[[89,90],[280,285]],11:[[149,150],[520,525]],13:[[179,180],[640,645]],17:[[239,240],[880,885]]};
 for(const x of rows){
  if(String([x.rank,x.augmented])!==String(expected[x.p][x.d]))throw Error("Unexpected rank");
  if(x.p===3){
   const n=x.d?15:1;
   if(String(x.local[1].members)!==String([n,n,n])||String(x.local[3].members)!==String([0,0,n]))throw Error("Unexpected triadic modulus witness");
  }else if(x.namedNonzero!==(x.d?15:1))throw Error("Named lift did not survive");
 }
 console.log(JSON.stringify(rows));
}
