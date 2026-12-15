const prime=65521;
const md=x=>((x%prime)+prime)%prime, mul=(x,y)=>md(x*y);
const inv=x=>{let y=1,b=md(x),n=prime-2;while(n){if(n%2)y=mul(y,b);b=mul(b,b);n=Math.floor(n/2);}if(!b)throw Error("zero denominator");return y;};
const rat=(a,b)=>mul(a,inv(b));
const j=(v,d=new Map())=>({v:md(v),d});
const jt=(x,k)=>j(mul(x.v,k),new Map([...x.d].map(([i,v])=>[i,mul(v,k)])));
const ja=(a,b)=>{const q=new Map(a.d);for(const [i,v] of b.d)q.set(i,md((q.get(i)||0)+v));return j(a.v+b.v,q)};
const jm=(a,b)=>ja(jt(j(a.v,a.d),b.v),j(0,jt(j(b.v,b.d),a.v).d));
const js=(a,b)=>ja(a,jt(b,-1));
const dot=(a,b)=>a.reduce((v,c,i)=>ja(v,jm(c,b[i])),j(0));
const cross=(a,b)=>[0,1,2].map(i=>js(jm(a[(i+1)%3],b[(i+2)%3]),jm(a[(i+2)%3],b[(i+1)%3])));
const prod=vals=>vals.reduce(jm,j(1));
const P2=x=>jt(js(jt(jm(x,x),3),j(1)),inv(2));
const beta=(a,b,n)=>js(dot(a,b),jm(dot(a,n),dot(b,n)));
const realCross=(a,b)=>[0,1,2].map(i=>md(a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]));
function run(L,seed,coplanar){
 const D=[0,1,2],N=L**3;
 const dirs=[[1,0,0],[0,1,0],[0,0,1],[rat(3,5),rat(4,5),0],[rat(5,13),0,rat(12,13)],[0,rat(8,17),rat(15,17)],[rat(12,13),rat(-5,13),0],[rat(2,3),rat(2,3),rat(1,3)]];
 const flat=[dirs[0],dirs[1],dirs[3],dirs[6]];
 const xyz=v=>D.map((_,k)=>Math.floor(v/L**k)%L);
 const vi=x=>x[0]+L*x[1]+L*L*x[2];
 const step=(v,i,s=1)=>vi(xyz(v).map((m,k)=>k===i?(m+s+L)%L:m));
 const half=(v,i,plus)=>6*v+2*i+(plus?0:1);
 const ax=Array.from({length:6*N},(_,e)=>{
  const v=Math.floor(e/6),i=Math.floor(e%6/2),x=xyz(v),[a,b]=D.filter(k=>k!==i).map(k=>x[k]);
  const h=(a+L*b+1)*271+i*8209+seed*10007;
  const mix=md(h*h+181*h*(a+1)+57*(b+seed)*(b+seed));
  const n=(coplanar?flat:dirs)[mix%(coplanar?flat.length:dirs.length)];
  return n.map(c=>e%2?md(-c):c);
 });
 for(let v=0;v<N;v++)for(let j0=0;j0<3;j0++)if(md(Array.from({length:6},(_,i)=>ax[6*v+i][j0]).reduce((a,b)=>a+b))!==0)throw Error("Gauss");
 for(const n of ax)if(md(n.reduce((a,b)=>a+b*b,0))!==1)throw Error("unit spin");
 const J=ax.map((n,e)=>n.map((v,k)=>j(v,new Map([[3*e+k,1]]))));
 const ps=[];const es=Array.from({length:3*N},()=>[]);
 const get=(v,i,plus)=>{
  const x=step(v,i,plus?1:-1);
  return {tail:v,head:x,a:half(v,i,plus),b:half(x,i,!plus),e:3*(plus?v:x)+i,plus};
 };
 for(let v=0;v<N;v++)for(const a of D)for(const b of D.filter(b=>b>a)){
  const A=get(v,a,true),B=get(A.head,b,true),C=get(B.head,a,false),E=get(C.head,b,false);
  const word=[A,B,C,E], p=ps.length;ps.push(word);
  word.forEach(w=>es[w.e].push(p));
 }
 let w2=j(0),w4=j(0);
 for(const word of ps){
  const d=word.map((x,i)=>dot(J[x.b],J[word[(i+1)%4].a]));
  const s=prod(d),t=prod(d.map(P2));
  const F2=jt(ja(j(1),s),inv(4)),F4=jt(ja(ja(j(2),jt(s,3)),t),inv(16));
  w2=ja(w2,jt(F2,inv(2)));w4=ja(w4,jt(js(F4,jt(jm(F2,F2),3)),inv(24)));
 }
 const parts=(p,e)=>{
  let word=ps[p],k=word.findIndex(w=>w.e===e);
  if(!word[k].plus){word=[...word].reverse().map(w=>({...w,a:w.b,b:w.a,tail:w.head,head:w.tail,plus:!w.plus})); k=word.findIndex(w=>w.e===e);}
  const [u,a,b,c]=[0,1,2,3].map(i=>word[(i+k)%4]);
  return {u,head:J[a.a],tail:J[c.b],inside:jm(dot(J[a.b],J[b.a]),dot(J[b.b],J[c.a]))};
 };
 for(let e=0;e<es.length;e++)for(let k=0;k<es[e].length;k++)for(let s=k+1;s<es[e].length;s++){
  const a=parts(es[e][k],e),b=parts(es[e][s],e),nx=J[a.u.a],ny=J[a.u.b];
  const C=js(jm(beta(a.tail,b.tail,nx),beta(a.head,b.head,ny)),
             jm(dot(nx,cross(a.tail,b.tail)),dot(ny,cross(a.head,b.head))));
  w4=ja(w4,jt(jm(jm(a.inside,b.inside),C),inv(128)));
 }
 let bracket=0;
 for(let e=0;e<ax.length;e++){
  const a=D.map(k=>w2.d.get(3*e+k)||0),b=D.map(k=>w4.d.get(3*e+k)||0);
  const c=realCross(a,b);bracket=md(bracket+ax[e].reduce((s,x,i)=>s+mul(x,c[i]),0));
 }
 return {L,seed,coplanar,W2:w2.v,W4:w4.v,bracket};
}

// Independent SU(2) quadrature. Five roots integrate every per-edge degree <=4.
const mQ=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const unit=x=>x.map(v=>v/Math.hypot(...x));
const dotR=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
const crossR=(x,y)=>[0,1,2].map(i=>x[(i+1)%3]*y[(i+2)%3]-x[(i+2)%3]*y[(i+1)%3]);
const th=Array.from({length:5},(_,j)=>2*Math.PI*j/5),spin=[0,0,1],neg=x=>x.map(v=>-v);
const q=(a,n)=>[Math.cos(a),...n.map(x=>Math.sin(a)*x)];
function condition(ang,path,exp){
 let s=0;for(const a of th)for(const b of th)for(const c of th)
  s+=mQ(mQ(mQ(q(ang,spin),q(a,path[0])),q(b,path[1])),q(c,path[2]))[0]**exp;
 return s/125;
}
const legs=[[[1,2,4],[2,-1,3],[2,3,1]],[[3,1,1],[-1,1,2],[2,4,1]],[[1,1,2],[1,3,1],[-2,1,1]],[[4,1,1],[2,1,3],[2,3,4]]].map(p=>p.map(unit));
const near=(x,y)=>{if(Math.abs(x-y)>1e-12)throw Error("independent angular contraction mismatch "+x+" "+y);};
for(const p of legs){
 const cs=[dotR(neg(spin),p[0]),dotR(neg(p[0]),p[1]),dotR(neg(p[1]),p[2]),dotR(neg(p[2]),spin)];
 const C1=cs.reduce((v,c)=>v*c,1),C2=cs.reduce((v,c)=>v*(3*c*c-1)/2,1);
 near(th.reduce((v,t)=>v+condition(t,p,2),0)/5,(1+C1)/4);
 near(th.reduce((v,t)=>v+condition(t,p,4),0)/5,(2+3*C1+C2)/16);
}
for(let i=0;i<legs.length;i++)for(let j=i+1;j<legs.length;j++){
 const [a,l,b]=legs[i],[c,m,d]=legs[j];
 const p=th.map(t=>condition(t,legs[i],2)),q0=th.map(t=>condition(t,legs[j],2));
 const actual=dotR(p,q0)/5-p.reduce((x,y)=>x+y,0)*q0.reduce((x,y)=>x+y,0)/25;
 const proj=(x,y)=>dotR(x,y)-x[2]*y[2];
 const t=dotR(a,l)*dotR(l,b)*dotR(c,m)*dotR(m,d);
 // outward head axes spin_y=-spin; outward incoming face-tail axes are -b,-d.
 const proposed=t*(proj(b,d)*proj(a,c)-dotR(spin,crossR(neg(b),neg(d)))*dotR(neg(spin),crossR(a,c)))/32;
 near(actual,proposed);
}
console.log("14 direct angular quadrature checks passed");
const seen=[run(8,2,false),run(8,3,false),run(8,2,true)];
console.log(JSON.stringify(seen));
if(seen[0].bracket===0&&seen[1].bracket===0)throw Error("no actual nonzero fixture");
if(seen[2].bracket!==0)throw Error("coplanar control");