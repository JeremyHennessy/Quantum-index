const P=65521,m=x=>((x%P)+P)%P,mm=(a,b)=>m(a*b);
const inv=x=>{let a=m(x),y=1,n=P-2;if(!a)throw Error('zero inverse');for(;n;n=Math.floor(n/2),a=mm(a,a))if(n%2)y=mm(y,a);return y;};
const r=(a,b)=>mm(a,inv(b)),D=[0,1,2],L=8,N=L**3;
const dot=(a,b)=>a.reduce((x,v,i)=>m(x+v*b[i]),0),cross=(x,y)=>D.map(i=>m(x[(i+1)%3]*y[(i+2)%3]-x[(i+2)%3]*y[(i+1)%3]));
const neg=a=>a.map(x=>m(-x)),scl=(a,c)=>a.map(x=>mm(x,c)),sum=(a,b)=>a.map((x,i)=>m(x+b[i])),sub=(a,b)=>sum(a,neg(b));
const qmul=([a,...u],[b,...v])=>[m(a*b-dot(u,v)),...sum(sum(scl(v,a),scl(u,b)),cross(u,v))];
const qcon=([a,...v])=>[a,...neg(v)],rot=(q,v)=>qmul(qmul(q,[0,...v]),qcon(q)).slice(1);
const xyz=v=>D.map((_,k)=>Math.floor(v/L**k)%L),idx=x=>x[0]+L*x[1]+L*L*x[2];
const move=(v,i,s=1)=>idx(xyz(v).map((m,k)=>k===i?(m+s+L)%L:m));
const half=(v,i,s)=>6*v+2*i+(s?0:1);
const edge=(v,i,plus)=>{const y=move(v,i,plus?1:-1);return {tail:v,head:y,a:half(v,i,plus),b:half(y,i,!plus),e:3*(plus?v:y)+i,plus,i};};
const face=(v,a,b)=>{const e=edge(v,a,true),f=edge(e.head,b,true),g=edge(f.head,a,false),h=edge(g.head,b,false);return [e,f,g,h]};
const target=face(0,0,1), ns=[1,1,-1,-1],lens=[1,4,2,3], basis=[[1,0,0],[0,1,0],[0,0,1]];
const dirs=[[1,0,0],[0,1,0],[0,0,1],[r(3,5),r(4,5),0],[r(5,13),0,r(12,13)],[0,r(8,17),r(15,17)],[r(12,13),r(-5,13),0],[r(2,3),r(2,3),r(1,3)]];
function run(seed,collinear=false,shift=false){
 const ax=Array.from({length:6*N},(_,e)=>{
  const v=Math.floor(e/6),i=Math.floor(e%6/2),x=xyz(v),[a,b]=D.filter(k=>k!==i).map(k=>x[k]);
  const h=(a+L*b+1)*271+i*8209+seed*10007,mix=m(h*h+181*h*(a+1)+57*(b+seed)*(b+seed));
  const n=collinear?dirs[2]:dirs[mix%dirs.length];return e%2?neg(n):n;
 });
 const weights=new Map();
 function axisKey(v,i){return i+':'+xyz(v).filter((_,k)=>k!==i).join(',');}
 target.forEach((e,i)=>weights.set(axisKey(e.plus?e.tail:e.head,e.i),lens[i]));
 const I=(v,i)=>weights.get(axisKey(v,i))||1;
 for(let v=0;v<N;v++){
  const sumJ=[0,1,2].map(k=>Array.from({length:6},(_,j)=>mm(ax[6*v+j][k],I(v,Math.floor(j/2)))).reduce((x,y)=>m(x+y),0));
  if(sumJ.some(x=>x!==0))throw Error('exact Gauss closure failed');
 }
 if(ns.reduce((s,n,i)=>s+n*lens[i],0)!==0)throw Error('target not resonant');
 const G=ax.map(n=>[0,0,0]);
 for(let v=0;v<N;v++)for(const a of D)for(const b of D.filter(k=>k>a)){
   const w=face(v,a,b),dots=w.map((u,i)=>dot(ax[u.b],ax[w[(i+1)%4].a]));
   w.forEach((u,i)=>{const a=u.b,b=w[(i+1)%4].a,c=mm(inv(8),dots.reduce((s,x,j)=>j===i?s:mm(s,x),1));
   G[a]=sum(G[a],scl(ax[b],c));G[b]=sum(G[b],scl(ax[a],c));});
 }
 let re=0,im=0,rP=0,iP=0;
 for(let count=0;count<256;count++){
  const ts=D.concat(3).map(i=>Math.floor(count/4**i)%4);
  const q=target.map((e,i)=>{
    const x=e.plus?e.a:e.b, n=ax[x],k=ts[i];
    const base=k%2===0?[k===0?1:P-1,0,0,0]:[0,...(k===1?n:neg(n))];
    return shift?qmul([r(3,5),...scl(n,r(4,5))],base):base;
  });
  const w=target.map((e,i)=>e.plus?q[i]:qcon(q[i]));
  let F=0;
  for(let k=0;k<4;k++){
   const e=target[k],a=e.plus?e.a:e.b,b=e.plus?e.b:e.a,n=ax[a];
   const d=sub(G[a],rot(q[k],G[b]));
   const dn=scl(sub(d,scl(n,dot(n,d))),inv(lens[k]));
   const g=basis.map(v=>{
    const X=[0,...v],V=e.plus?qmul(X,q[k]):qmul(qcon(q[k]),[0,...neg(v)]);
    return w.map((x,i)=>i===k?V:x).reduce(qmul)[0];
   });
   F=m(F+dot(g,dn));
  }
  const phase=((ts.reduce((s,k,i)=>s+ns[i]*k,0)%4)+4)%4;
  const trace=w.reduce(qmul)[0];
  if(phase===0){re=m(re+F);rP=m(rP+trace);}else if(phase===1){im=m(im-F);iP=m(iP-trace);}else if(phase===2){re=m(re-F);rP=m(rP-trace);}else{im=m(im+F);iP=m(iP+trace);}
 }
 return [mm(re,inv(256)),mm(im,inv(256)),mm(rP,inv(256)),mm(iP,inv(256))];
}
const xs=[run(2),run(3),run(2,true)];
for(const seed of [2,3])if(JSON.stringify(run(seed,false,true))!==JSON.stringify(xs[seed-2]))throw Error('shifted grid failed exact character extraction');
if(xs.slice(0,2).every(x=>x.slice(0,2).every(c=>c===0)||x.slice(2).every(c=>c===0)))throw Error('missing exact resonant witness');
if(xs[2].slice(0,2).some(x=>x!==0))throw Error('collinear null control failed');
const relative=xs.slice(0,2).map(([a,b,c,d])=>m(a*c+b*d));if(relative.some(x=>x===0))throw Error('missing cosine component');
console.log(JSON.stringify({prime:P,torus:L,coefficients:xs,relativeCosineResidues:relative}));