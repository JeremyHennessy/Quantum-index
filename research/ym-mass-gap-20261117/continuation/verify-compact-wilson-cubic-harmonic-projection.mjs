const add=(a,b)=>a.map((x,i)=>x+b[i]), neg=a=>a.map(x=>-x), sub=(a,b)=>add(a,neg(b)), sc=(a,c)=>a.map(x=>c*x);
const dp=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const im=q=>q.slice(1), inv=q=>[q[0],...neg(im(q))], id=[1,0,0,0];
const prod=(q,r)=>[q[0]*r[0]-dp(im(q),im(r)),...add(add(sc(im(q),r[0]),sc(im(r),q[0])),cross(im(q),im(r)))];
const ad=(q,v)=>im(prod(prod(q,[0,...v]),inv(q)));
const norm=v=>Math.hypot(...v);
const det=(a,b,c)=>dp(a,cross(b,c));
const e=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
const x=[1,2,1,2];
let seed=1937;
const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**31)-1;
const exp=v=>[Math.cos(norm(v)),...sc(v,norm(v)?Math.sin(norm(v))/norm(v):1)];
function check(cond,msg){if(!cond)throw Error(msg);}
let paths=0,rems=0,gauges=0,wick=0;
for(let trial=0;trial<160;trial++){
  const size=0.02+0.8*(trial%7)/6;
  const random=()=>exp([rnd(),rnd(),rnd()].map(x=>size*x));
  const links=new Map(), gauge=new Map();
  function get(map,key,create){if(!map.has(key))map.set(key,create());return map.get(key);}
  const U=(i,z)=>get(links,z.join(',')+'|'+i,random);
  const g=z=>get(gauge,z.join(','),random);
  const Ug=(i,z)=>prod(prod(g(z),U(i,z)),inv(g(add(z,e[i]))));
  const P=(V,i,j,z)=>[V(i,z),V(j,add(z,e[i])),inv(V(i,add(z,e[j]))),inv(V(j,z))].reduce(prod,id);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)for(let k=0;k<4;k++)if(k!==i&&k!==j){
    function data(V){
      const y=sub(x,e[j]), z=add(y,e[i]);
      const a=prod(V(i,x),inv(V(j,z))), b=prod(inv(V(j,y)),V(i,y));
      const q=prod(a,inv(b)), P0=P(V,i,j,y);
      const f=im(P(V,i,k,x)), h=ad(inv(V(j,y)),im(P0)), v=ad(b,im(P(V,j,k,z)));
      const r=sub(ad(a,im(P(V,j,k,z))),v);
      return {q,h,v,f,r,c:-2*det(f,h,v),ward:dp(f,r),expected:prod(prod(inv(V(j,y)),inv(P0)),V(j,y))};
    }
    const d=data(U), t=data(Ug);
    check(norm(sub(d.q,d.expected))<3e-14 && norm(add(im(d.q),d.h))<3e-14,'shifted path sign');paths++;
    check(Math.abs(d.ward-d.c)<=3*norm(sub(d.q,id))**2*norm(d.f)*norm(d.v)+1e-14,'global compact remainder');rems++;
    check(Math.abs(d.c-t.c)<3e-14 && Math.abs(d.ward-t.ward)<3e-14,'gauge invariant');gauges++;
  }
}
const basis=[[1,0,0],[0,1,0],[0,0,1]], f=(i,j)=>i>j?neg(f(j,i)):i===0&&j===1?basis[2]:i===0&&j===2?neg(basis[1]):i===1&&j===2?basis[0]:[0,0,0];
let C=0;
for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)if(i!==j&&j!==k&&k!==i)C-=2*det(f(i,k),f(i,j),f(j,k));
check(C===12,'constant co-closed color example');
for(let t=0;t<120;t++){
  const ints=()=>Array.from({length:3},()=>Math.floor((rnd()+1)*4)-4);
  const m=Array.from({length:3},ints), L=Array.from({length:3},ints);
  let a=0;
  for(let bits=0;bits<512;bits++){
    const Z=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>1-2*((bits>>(3*i+j))&1)));
    const v=m.map((u,i)=>u.map((p,j)=>p+L[i].reduce((s,l,r)=>s+l*Z[r][j],0)));
    a+=det(...v);wick++;
  }
  check(a===512*det(...m),'antisymmetric covariance contracts to zero');
}
console.log({paths,rems,gauges,wick,C});
