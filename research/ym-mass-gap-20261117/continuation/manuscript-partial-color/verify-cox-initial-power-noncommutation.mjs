// Exact finite reproduction using published Cox generators, not a general asymptotic proof.
// Run with Node.js: node verify-cox-boundary-power-quotient.mjs
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){const c=a%b;a=b;b=c}return a};
 const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j]);
 const triples=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)triples.push([i,j,k]);
 const xy=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)xy.push([i,j]);
 const q=Array.from({length:5},(_,i)=>Array.from({length:4},(_,j)=>i===4?1:Number(i===j)));
 const key=(a)=>a.reduce((s,v,i)=>s+v*64**i,0);
 const poly=(ts)=>new Map(ts.map(([e,c])=>[key(e),BigInt(c)]).filter(x=>x[1]));
 const unit=new Map([[0,1n]]);
 const mul=(a,b)=>{const p=new Map();for(const [u,x] of a)for(const [v,y] of b){const k=u+v;p.set(k,(p.get(k)||0n)+x*y)}for(const [k,v] of p)if(!v)p.delete(k);return p};
 const mon=(i,j)=>Array.from({length:4},(_,z)=>Number(z===i)+Number(z===j));
 const ranker=()=>{const rows=new Map();function add(p){let a=new Map(p);while(a.size){let i=Math.min(...a.keys()),v=a.get(i),row=rows.get(i);if(!row){let g=0n;for(const x of a.values())g=gcd(g,x);if(v<0n)g=-g;for(const [k,x] of a)a.set(k,x/g);rows.set(i,a);return;}const w=row.get(i),g=gcd(v,w),x=w/g,y=v/g;for(const [k,z] of a)a.set(k,z*x);for(const [k,z] of row)a.set(k,(a.get(k)||0n)-z*y);let h=0n;for(const [k,z] of a){if(!z)a.delete(k);else h=gcd(h,z)}if(h>1n)for(const [k,z] of a)a.set(k,z/h)}}return {add,rank:()=>rows.size}};
 const gens=[];
 for(const t of triples){let co=[];if(!t.includes(4)){const i=[0,1,2,3].find(j=>!t.includes(j));co=[[mon(i,-1),1]]}else{const [i,j]=[0,1,2,3].filter(x=>!t.includes(x));co=[[mon(i,-1),1],[mon(j,-1),-1]]}gens.push({name:"plane "+t.map(i=>i+1).join(""),h:1,dp:q.map((_,i)=>Number(t.includes(i))),dl:pairs.map(([i,j])=>Number(t.includes(i)&&t.includes(j))),p:poly(co),isPlane:true});}
 for(let m=0;m<5;m++){const a=[0,1,2,3,4].filter(i=>i!==m);for(let j=1;j<4;j++){const g=[a[0],a[j]],h=a.filter(i=>!g.includes(i));const cross=g.flatMap(i=>h.map(k=>[Math.min(i,k),Math.max(i,k)]));const pts=[...q,...cross.map(([i,j])=>q[i].map((x,k)=>x+q[j][k]))];const vals=pts.map(p=>xy.map(([i,j])=>BigInt(p[i]*p[j])));
 const rr=ranker();for(const row of vals)rr.add(new Map(row.map((v,i)=>[i,v]).filter(x=>x[1])));assert(rr.rank()===5,"KV linear constraints not rank five");
 let coeff=null;for(let z=0;z<3**6;z++){let v=z,c=[];for(let i=0;i<6;i++){c.push(BigInt(v%3-1));v=Math.floor(v/3)}if(c.every(x=>x===0n))continue;if(vals.every(r=>r.reduce((s,x,i)=>s+x*c[i],0n)===0n)){coeff=c;break}}
 assert(coeff!==null,"KV polynomial not found");gens.push({name:"KV "+g.join("")+"/"+h.join(""),h:2,dp:[1,1,1,1,1],dl:pairs.map(([i,j])=>Number(cross.some(([u,v])=>u===i&&v===j))),p:poly(xy.map(([i,j],k)=>[mon(i,j),coeff[k]])),isPlane:false});
 }}
 assert(gens.length===25,"expected 10 planes + 15 KV");
 const expected=[[3,0,34,29],[4,1,65,55]];
 const results=[];
 for(const [n,K,D,R] of expected){
 const items=[]; const a=n-Math.floor(K/2),b=Math.ceil((3*n-K)/2),full=ranker(),cut=ranker(),dps=[0,0,0,0,0],dls=Array(10).fill(0),exps=Array(25).fill(0);let valid=0,soft=0,leaves=0;
 function walk(start,left,p){
 if(left===0){leaves++;if(dps.some(v=>v<n))return;valid++;
 const removed=dps.some(v=>v-n>=a)||dls.some(v=>v>=b)||exps.slice(0,10).some(v=>v>=a);
 const ex=[...exps,...dps.map(v=>v-n),...dls];
items.push({ex,p,removed});
full.add(p);if(removed){soft++;cut.add(p)}return;}
 for(let i=start;i<gens.length;i++){const g=gens[i];if(g.h>left)continue;for(let j=0;j<5;j++)dps[j]+=g.dp[j];for(let j=0;j<10;j++)dls[j]+=g.dl[j];exps[i]++;walk(i,left-g.h,mul(p,g.p));exps[i]--;for(let j=0;j<5;j++)dps[j]-=g.dp[j];for(let j=0;j<10;j++)dls[j]-=g.dl[j];}
 }
 walk(0,2*n,unit);
 assert(full.rank()===D&&cut.rank()===R,`rank mismatch n=${n}: ${full.rank()} ${cut.rank()} expected ${D} ${R}`);
 const reports=[];
 const wt=x=>x.ex.slice(0,10).reduce((a,b)=>a+b,0)+x.ex.slice(25,30).reduce((a,b)=>a+b,0);
let orderNo=0;for(const order of [Array.from({length:40},(_,i)=>i),Array.from({length:40},(_,i)=>39-i),Array.from({length:40},(_,i)=>(i+25)%40), Array.from({length:40},(_,i)=>i)]){
 const weighted=++orderNo===4; items.sort((u,v)=>{if(weighted&&wt(u)!==wt(v))return wt(u)-wt(v);for(const i of order)if(u.ex[i]!==v.ex[i])return u.ex[i]-v.ex[i];return 0});
 const standard=ranker(),kept=[];let last=0;
 for(const x of items){standard.add(x.p);if(standard.rank()!==last){++last;kept.push(x);}if(last===D)break;}
 const bad=kept.filter(x=>x.removed),purported=D-bad.length;
 if(weighted)assert(kept.every(x=>wt(x)===0)&&bad.length===0,"weighted standards"); reports.push({order:order.slice(0,3),weighted,purported,actual:D-R,bad:bad.length});
}
console.log({n,reports});
results.push({n,K,ambient:full.rank(),excluded:cut.rank(),survivors:full.rank()-cut.rank(),degreeMonomials:valid,softMonomials:soft,enumerated:leaves});
 }
 return results;
}
const results = verify();
console.log(JSON.stringify(results,null,2));

