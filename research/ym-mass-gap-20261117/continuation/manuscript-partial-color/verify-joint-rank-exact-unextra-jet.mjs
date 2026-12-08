// Exact characteristic-zero first-window lift test. All elimination over BigInt fractions.
const ck=(p,m)=>{if(!p)throw Error(m)};
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const f=(a,b=1n)=>{if(!a)return [0n,1n];const d=gcd(a,b)*(b<0n?-1n:1n);return [a/d,b/d];};
const Z=f(0n), one=f(1n), plus=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),times=(x,y)=>f(x[0]*y[0],x[1]*y[1]), div=(x,y)=>f(x[0]*y[1],x[1]*y[0]), neg=x=>[-x[0],x[1]];
const zero=n=>Array(n).fill(Z), ax=(x,y,k)=>x.map((v,i)=>plus(v,times(k,y[i])));
function strip(sys, v, w){for(const r of sys){const k=neg(v[r.i]);if(k[0]){v=ax(v,r.v,k);w=ax(w,r.w,k);}}return [v,w];}
function insert(sys,v,w){[v,w]=strip(sys,v,w);const i=v.findIndex(x=>x[0]);if(i<0)return w;const u=div(one,v[i]);sys.push({i,v:v.map(x=>times(x,u)),w:w.map(x=>times(x,u))});return null;}
const C=(n,k)=>{if(k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r;};
const mul=(x,y)=>{const out=new Map;for(const [i,u] of x)for(const [j,v] of y)out.set(i+j,(out.get(i+j)??0n)+u*v);return [...out].filter(x=>x[1]);};
const A=[[16,1n]], D=[[16,1n],[17,2n],[18,1n]], alpha=[[16,1n],[17,1n],[1,1n]], gamma=[[17,1n],[18,1n],[1,-1n]];
function test(q,s,a,c,ix=0,ak=0,bk=0){
 const g=a+c-q,m=a+c-2*q-2,T=m+1+ak,J=2*m+3+bk, W=c+2,L=(a+1)*W,idx=(x,y)=>x*W+y;
 ck(q>=m+1&&ix<=q-m-1,"residual slot");
 const mons=Array.from({length:L},(_,i)=>[Math.floor(i/W),i%W]), support=(x,y,k)=>x+y<=q||(x<=a-k&&y<=c+k&&x+y>=g);
 const lists=[0,1].map(k=>mons.map(([x,y],i)=>support(x,y,k)?i:-1).filter(i=>i>=0));
 const common=lists[0].filter(i=>lists[1].includes(i)), jmons=mons.filter(([i,j])=>i+j<q+s+1);
 const jet=i=>jmons.map(([r,s])=>f(C(mons[i][0],r)*C(mons[i][1],s)));
 const e=i=>{const v=zero(L);v[i]=one;return v;};
 const jetOf=w=>w.reduce((z,t,i)=>t[0]?ax(z,jet(i),t):z,zero(jmons.length));
 const basis=(is)=>{const sys=[],kern=[];for(const i of is){const v=insert(sys,jet(i),e(i));if(v)kern.push(v);}return [sys,kern];};
 const [js]=basis(common), M=[];
 const act=(v,axis)=>{const w=v.slice();for(let i=0;i<L;i++)if(v[i][0]){const [x,y]=mons[i],dest=axis===0?idx(x+1,y):idx(x,y+1);ck(axis===0?x<a:y<c+1,"actual support cap");w[dest]=plus(w[dest],neg(v[i]));}return w;};
 for(const [k,is] of lists.entries())for(const v of basis(is)[1])insert(M,act(v,1-k),[]);
 const gaps=new Map;
 const set=(key,i,val)=>{if(!gaps.has(key))gaps.set(key,zero(L));const w=gaps.get(key);w[i]=plus(w[i],f(val));};
 // c_(q+1+k) = b D^(m−k) H^k (X−Y) X^(a−q−1) Y^(c−q).
 for(let k=0;k<=m;k++)for(let r=0;r<=k;r++){
   let poly=[[1+16*ak+bk,C(k,r)]];
   for(let j=0;j<m-k;j++)poly=mul(poly,D);
   for(let j=0;j<r;j++)poly=mul(poly,alpha);
   for(let j=r;j<k;j++)poly=mul(poly,gamma);
   for(const [key,v] of poly){set(key,idx(a-q-1+r+ix+1,c-q+k-r+q-m-1-ix),v);set(key,idx(a-q-1+r+ix,c-q+k-r+q-m-1-ix+1),-v);}
 }
 const cs=new Map;
 let firstFailure=null;
 for(const [key,w] of gaps){
   ck(key>>4<T&&(key%16)>0&&(key%16)<J-1,"endpoint and degree");
   const [r,v]=strip(js,jetOf(w),w);
   if(r.some(x=>x[0])){firstFailure=["Taylor",key];break;}
   ck(jetOf(v).every(x=>!x[0]),"check exact Taylor lift");cs.set(key,v);
 }
 if(firstFailure)return {q,s,a,c,T,J,extra:0,firstFailure};
 const out=new Map;
 for(const [k,v] of cs)for(const [axis,p] of [alpha,gamma].entries())for(const [j,n] of p)out.set(k+j,ax(out.get(k+j)??zero(L),act(v,axis),f(n)));
 for(const [k,v] of out){if(strip(M,v,[])[0].some(x=>x[0]))return {q,s,a,c,T,J,extra:0,firstFailure:["membership",k]};}
 return {q,s,a,c,T,J,extra:1,checkedSlots:out.size};
}
for(const q of [2,3,4,5]){const m=q-1;for(let a=q+2;a<=q+m+1;a++){const c=2*q+2+m-a;for(let s=0;s<=q;s++)console.log(test(q,s,a,c));}}
let multi=0;for(let q=3;q<=5;q++)for(let m=1;m<q-1;m++)for(let ix=0;ix<q-m;ix++)for(let ak=0;ak<=1;ak++)for(let bk=0;bk<=1;bk++){
 const v=test(q,0,q+2,q+m,ix,ak,bk);ck(v.extra===1,"multi-slot lift");multi++;
}console.log({multi});
