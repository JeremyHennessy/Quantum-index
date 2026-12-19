const p=7,m=7,q=1,n=8,ds=Array(6).fill(n),pow=ds.map((_,i)=>9**i),I=[0,1,2,3,4,5], pairs=[[0,1],[2,3],[2,4],...I.slice(2).flatMap(i=>[[0,i],[1,i]])];
const mod=x=>(x%p+p)%p;
const choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
function tops(ds,cb){const top=[];function f(i,s,prevB){if(i===6){if(s===ds.reduce((a,b)=>a+b,0)/2)cb(top.slice());return;}for(let k=0;k<=ds[i];k++){const nowB=prevB+ds[i]-k;if(nowB>s)continue;top.push(k);f(i+1,s+k,nowB);top.pop();}}f(0,0,0);}
function poly(top,ds){
 const X=I.flatMap(i=>Array(top[i]).fill(i)),Y=I.flatMap(i=>Array(ds[i]-top[i]).fill(i)),mult=new Map();
 for(let j=0;j<X.length;j++){const k=6*X[j]+Y[j];mult.set(k,(mult.get(k)||0)+1);}
 let a=new Map([[0,1]]);
 for(const [k,b] of mult){const u=pow[Math.floor(k/6)],v=pow[k%6],A=new Map();
 for(let l=0;l<=b;l++){const c=mod(choose(b,l)*(l%2?-1:1));if(!c)continue;const off=u*(b-l)+v*l;
 for(const [key,x] of a){const j=key+off,w=mod((A.get(j)||0)+c*x);if(w)A.set(j,w);else A.delete(j);}}
 a=A;}
 return a;
}
const MASK=Array.from({length:64},(_,mask)=>{
 const C=[];let seen=0;
 for(let i=0;i<6;i++)if((mask>>i&1)&&!(seen>>i&1)){let set=1<<i;for(let j=0;j<6;j++)for(const [a,b] of pairs)if((mask>>a&1)&&(mask>>b&1)&&((set>>a&1)||(set>>b&1)))set|=1<<a|1<<b;seen|=set;C.push(I.filter(i=>set>>i&1));}
 return C;
});
const idx=new Map(),words=new Map();
function target(j){if(words.has(j))return words.get(j);
 const a=pow.map(t=>Math.floor(j/t)%9);let mask=0,key=0;
 for(const i of I){const x=a[i]%m,y=(n-a[i])%m;if(x+y===q)mask|=1<<i;key+=x*pow[i];}
 let counter=0;for(const C of MASK[mask])counter=7*counter+C.reduce((r,i)=>r+Math.floor(a[i]/m),0);
 const k=key*200000+counter;if(!idx.has(k))idx.set(k,idx.size);const ret=idx.get(k);words.set(j,ret);return ret;
}
function ranker(){const piv=new Map(),inv=[0,1,4,5,2,3,6];let count=0;return {put(a){count++;while(a.size){let j=Infinity;for(const k of a.keys())if(k<j)j=k;const f=a.get(j);
 if(!piv.has(j)){const t=inv[f];for(const [k,v] of a)a.set(k,mod(t*v));piv.set(j,a);return;}for(const [k,v] of piv.get(j)){const w=mod((a.get(k)||0)-f*v);if(w)a.set(k,w);else a.delete(k);}}},out(){return [count,piv.size];}}}
const quotient=ranker(), image=ranker();
tops(ds,top=>{const a=new Map();for(const [j,c] of poly(top,ds)){const k=target(j),v=mod((a.get(k)||0)+c);if(v)a.set(k,v);else a.delete(k);}quotient.put(a);});
for(const [u,v] of pairs){const d=ds.map((x,i)=>i===u||i===v?x-m:x);tops(d,top=>{const a=new Map();for(const [j,c] of poly(top,d)){const x=j+m*pow[u],y=j+m*pow[v];for(const [k,val] of [[x,c],[y,-c]]){const t=mod((a.get(k)||0)+val);if(t)a.set(k,t);else a.delete(k);}}image.put(a);});}
if(JSON.stringify(quotient.out())!=="[369,137]"||JSON.stringify(image.out())!=="[363,232]")throw Error("literal rank verification failed");
console.log(JSON.stringify({quotient:quotient.out(),image:image.out(),monomialKeys:words.size,quotientKeys:idx.size,ambientInvariant:quotient.out()[0]-quotient.out()[1],nonlift:quotient.out()[0]-quotient.out()[1]-image.out()[1]}));
