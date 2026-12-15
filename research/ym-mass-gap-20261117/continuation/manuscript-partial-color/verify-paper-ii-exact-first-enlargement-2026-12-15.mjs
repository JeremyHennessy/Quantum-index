const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];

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

function put(p,k,v){let x=(p.get(k)||0n)+v;if(x)p.set(k,x);else p.delete(k);}
function integral(f){let p=new Map([[0,1n]]); for(const [a,b] of f){
 if(b===1)continue;const q=new Map();
 for(const[k,v]of p){if(a===0)put(q,k+32**(b-2),v); else if(a===1)put(q,k,-v);else{put(q,k+32**(b-2),v);put(q,k+32**(a-2),-v);}}
 p=q;
}return p;}
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;};
function rankQ(columns){
 const pivots=new Map();let maxBits=0,eliminations=0;
 for(let v of columns){
  while(v.size){
    let k=Infinity; for(const i of v.keys())if(i<k)k=i;
    const u=pivots.get(k); if(!u){pivots.set(k,v);maxBits=Math.max(maxBits,...[...v.values()].map(x=>x.toString(2).length));break;}
    const a=v.get(k),b=u.get(k),g=gcd(a,b);
    const w=new Map([...v].map(([i,c])=>[i,c*(b/g)]));for(const[i,c]of u)put(w,i,-c*(a/g));
    let content=0n;for(const x of w.values()){content=gcd(content,x);if(content===1n)break;}
    if(content>1n)for(const [i,c] of w)w.set(i,c/content);
    v=w;eliminations++;
  }
 }
 return [pivots.size,eliminations,maxBits];
}
function columnSets(d,K){
 const ambient=bases(d).map(integral), range=[];
 for(const[a,b]of E){let n=Math.ceil((d[a]+d[b]-K)/2),v=d.slice();v[a]-=n;v[b]-=n;
 const pairs=Array.from({length:n},()=>[a,b]);for(const f of bases(v))range.push(integral([...f,...pairs]));}
 return [ambient,range];
}
const digits=k=>[0,1,2,3].map(i=>Math.floor(k/32**i)%32);
function iso(cols,d,a,b){return cols.map(col=>{const p=new Map();for(const[k,v]of col){
 const e=digits(k), weight=e.reduce((x,y)=>x+y,0);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){const f=i?e.map((x,k)=>d[k+2]-x):e.slice();if(j)[f[1],f[2]]=[f[2],f[1]];
 const sign=(i?a*((weight+d[1])%2?-1:1):1)*(j?b:1);
 put(p,f.reduce((s,x,k)=>s+x*32**k,0),BigInt(sign)*v);}
 }return p;});}
let out=[];
for(const d of [[8,8,10,8,8,10],[8,8,8,8,10,10]]){
 const [ambient,range]=columnSets(d,4), full=rankQ(range);
 const res={d,ambient:ambient.length,cols:range.length,full,sectors:[]};
 if(d[3]===d[4])for(const[a,b]of [[1,1],[-1,1],[1,-1],[-1,-1]])res.sectors.push([a,b,rankQ(iso(ambient,d,a,b))[0],rankQ(iso(range,d,a,b))[0]]);
 out.push(res);
}
console.log(JSON.stringify(out));

function traceCycle(d,K,g){
 const edgeMap=E.map(([a,b])=>{const x=g[a],y=g[b],id=E.findIndex(([u,v])=>u===Math.min(x,y)&&v===Math.max(x,y));if(id<0)throw Error("not invariant graph");return [id,x>y];});
 let tr=[0,0,0,0,0];
 for(let mask=0;mask<(1<<E.length);mask++){
  const J=E.map((_,i)=>i).filter(i=>mask>>i&1), r=d.slice();
  const im=J.map(i=>edgeMap[i][0]);if(im.some(i=>!(mask>>i&1)))continue;
  let sign=1;
  for(let j=0;j<J.length;j++){
   const i=J[j],[a,b]=E[i], p=Math.ceil((d[a]+d[b]-K)/2);r[a]-=p;r[b]-=p;
   if(edgeMap[i][1]&&p%2)sign=-sign;
   for(let k=0;k<j;k++)if(im[k]>im[j])sign=-sign;
  }
  if(r.some(x=>x<0))continue;
  const seen=new Set();let w=new Map([[0,1]]);
  for(let i=0;i<6;i++)if(!seen.has(i)){
    let q=i,len=0;do{seen.add(q);len++;if(r[q]!==r[i])throw Error("unequal residual cycle");q=g[q];}while(q!==i);
    const n=new Map();for(const[a,b]of w)for(let t=-r[i];t<=r[i];t+=2)n.set(a+len*t,(n.get(a+len*t)||0)+b);w=n;
  }
  if(J.length>=tr.length)throw Error("higher grade unexpectedly nonzero");
  tr[J.length]+=sign*((w.get(0)||0)-(w.get(2)||0));
 }
 return tr;
}
const labels=[8,8,10,8,8,10], permutations=[[0,1,2,3,4,5],[1,0,2,3,4,5],[0,1,2,4,3,5],[1,0,2,4,3,5]];
const traces=permutations.map(g=>traceCycle(labels,4,g));
function pieces(a,b){return traces[0].map((_,i)=>(traces[0][i]+a*traces[1][i]+b*traces[2][i]+a*b*traces[3][i])/4);}
const isos=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([a,b])=>pieces(a,b));
const actual=out[0].sectors;
 const H1=isos.map(([c0,c1,c2,c3],i)=>{if(c0!==actual[i][2])throw Error("ambient character does not match projected rank"); return c1-c2+c3-actual[i][3];});
 if(JSON.stringify(H1)!==JSON.stringify([1,5,6,10]))throw Error("unexpected isotype split");
 if(out[0].full[0]!==431||out[1].full[0]!==432)throw Error("unexpected exact rank");
 if(H1.reduce((a,b)=>a+b,0)!==731-431-278||743-432-283!==28)throw Error("unexpected H1 rank");
 console.log(JSON.stringify({traces,isos,H1,witnessPlacementH1:28}));
