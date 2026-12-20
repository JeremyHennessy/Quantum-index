// Exact mod-49 binomial and cut-grade checks; no large Smith claims.
let checks=0;
const require=(x)=>{if(!x)throw Error("exact check "+checks);checks++;};
const mod=(x,m)=>(x%m+m)%m;
function times(a,b,m){
 const c=new Map();
 for(const [i,x] of a)for(const [j,y] of b){
  const k=i+j,v=mod((c.get(k)||0n)+x*y,m);
  if(v)c.set(k,v);else c.delete(k);
 }
 return c;
}
function times7(a){let r=new Map([[0n,1n]]);for(let j=0;j<7;j++)r=times(r,a,49n);return r;}
function choose(n,k){let c=1n;for(let j=1n;j<=k;j++)c=c*(n-j+1n)/j;return c;}
const seed=new Map(Array.from({length:8},(_,i)=>[BigInt(i),mod((i%2?-1n:1n)*choose(7n,BigInt(i)),49n)]));
const interior=new Map([...seed].filter(([j])=>j>0n&&j<7n).map(([j,c])=>[j,c/7n]));
let m=7n,q=1n, got=new Map([[0n,1n],[1n,48n]]);
for(let j=1;j<=10;j++,m*=7n,q*=7n){
 got=times7(got);
 require(got.size===8);
 for(const [ex,val] of seed)require(got.get(ex*q)===val);
 for(const [ex,val] of got)require(ex%q===0n&&seed.get(ex/q)===val);
 for(const [ex,val] of interior)require(got.get(ex*q)/7n===val);
 if(j<=3)for(let k=0n;k<=m;k++)require((got.get(k)||0n)===mod((k%2n?-1n:1n)*choose(m,k),49n));
 const n=8n*q;
 require(n-n/8n===m&&n-m===q);
 for(let x=0;x<6;x++)for(let y=x+1;y<6;y++)for(let i=0;i<6;i++){
  const endpoint=i===x||i===y;
  require((endpoint?1n:8n)*q+(endpoint?m:0n)===n);
 }
}
console.log(JSON.stringify({checks,scales:10}));