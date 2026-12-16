// Independent cubic incidence and rational denominators for the embedded flux dimer.
let n=0; const ok=(x,m)=>{if(!x)throw Error(m);n++;};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const d=gcd(a,b)||1n;return [a/d,b/d];};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d);
const times=([a,b],[c,d])=>Q(a*c,b*d), neg=([a,b])=>[-a,b];
const num=x=>x.join('/');
function split(t){return [[t+6,Q(t+2,2*(t+1))],[4-t,Q(t,2*(t+1))]];}
function F(t){return split(t).reduce((s,[gap,w])=>gap?plus(s,times(w,Q(-1,gap))):s,Q(0));}
for(let t=0;t<500;t++){
 const [[dp,p],[dm,q]]=split(t);
 ok(num(plus(p,q))==='1/1','normalization');
 ok(dp===(t+1)*(t+3)/2-t*(t+2)/2+4.5,'increasing gap');
 if(t)ok(dm===(t-1)*(t+1)/2-t*(t+2)/2+4.5,'decreasing gap');
 if(t)ok((dm===0)===(t===4),'resonance');
}
function graph(L){
 const edge=(x,ax)=>x.map(t=>(t+L)%L).join(',')+':'+ax;
 const f=(x,ax,ay)=>{const y=x.slice(),z=x.slice();y[ax]++;z[ay]++;return [edge(x,ax),edge(y,ay),edge(z,ax),edge(x,ay)].sort();};
 const a=f([0,0,0],0,1),b=f([1,0,0],0,1),union=new Set([...a,...b]),sa=new Set(a),sb=new Set(b);
 const all=[];
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)all.push(f([x,y,z],i,j));
 const ext=all.filter(k=>k.join()!=a.join()&&k.join()!=b.join());
 let cu=[0,0,0,0,0],cv=[0,0,0,0,0];
 for(const p of ext){
  const ds=p.filter(e=>union.has(e));ok(ds.length<=1,'external incidence');
  const e=ds[0];
  const u=sb.has(e)?4:0, v=sa.has(e)&&sb.has(e)?3:sa.has(e)?1:sb.has(e)?4:0;
  cu[u]++;cv[v]++;
  const cross=new Set(p);for(const e of a){if(cross.has(e))cross.delete(e);else cross.add(e);}
  ok(!all.some(q=>q.length===cross.size&&q.every(k=>cross.has(k))),'different column parity');
 }
 ok(cu[4]===11&&cv[4]===9&&cv[3]===2&&cv[1]===9,'exterior count');
 const change=(xs,ys)=>xs.reduce((s,x,t)=>plus(s,times(Q(x-ys[t]),F(t))),Q(0));
 return change(cu,cv);
}
const r=graph(5),s=graph(6);
ok(num(r)===num(s),'volume independent difference');
const total=plus(Q(106489,1178100),r);
console.log({checks:n,exterior:num(r),full:num(total),ts:[0,1,3,4].map(t=>[t,num(F(t))])});

