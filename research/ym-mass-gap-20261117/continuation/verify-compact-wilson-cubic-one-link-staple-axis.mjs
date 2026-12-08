const dd=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), sum=(a,b)=>a.map((x,i)=>x+b[i]), sc=(a,c)=>a.map(x=>x*c);
const ns=a=>Math.hypot(...a), neg=a=>sc(a,-1), diff=(a,b)=>sum(a,neg(b)), im=q=>q.slice(1);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const inv=q=>[q[0],...neg(im(q))], I=[1,0,0,0];
const mul=(a,b)=>[a[0]*b[0]-dd(im(a),im(b)),...sum(sum(sc(im(a),b[0]),sc(im(b),a[0])),cross(im(a),im(b)))];
const prod=(...q)=>q.reduce(mul,I), det=(a,b,c)=>dd(a,cross(b,c));
const ex=v=>[Math.cos(ns(v)),...sc(v,ns(v)?Math.sin(ns(v))/ns(v):1)];
const e=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
let seed=33947;const rand=()=>2*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32)-1;
const rq=()=>ex([rand(),rand(),rand()]);
function ck(t,m){if(!t)throw Error(m);}
let trace=0,corners=0,moments=0,coherent=0;
for(let it=0;it<2048;it++){
 const a=rq(),b=rq(),c=rq();
 const f=W=>det(im(mul(W,a)),im(mul(W,b)),im(c));
 const got=e.reduce((s,w)=>s+f(w),0), want=-2*dd(im(prod(inv(a),b)),im(c));
 ck(Math.abs(got-want)<3e-14,'fiber trace');trace++;
}
function corner(U,i,j,k,x){
 const y=diff(x,e[j]), z=sum(y,e[i]), w=sum(x,e[i]), W=U(i,x);
 const a=prod(U(k,w),inv(U(i,sum(x,e[k]))),inv(U(k,x)));
 const B=prod(inv(U(j,y)),U(i,y)), J=U(j,z), b=inv(prod(B,J));
 const P=(i,j,x)=>prod(U(i,x),U(j,sum(x,e[i])),inv(U(i,sum(x,e[j]))),inv(U(j,x)));
 const C=prod(B,P(j,k,z),inv(B));
 const B2=prod(inv(U(j,y)),P(i,j,y),U(j,y));
 const original=-2*det(im(P(i,k,x)),im(B2),im(C));
 const rewritten=2*det(im(prod(W,a)),im(prod(W,b)),im(C));
 ck(Math.abs(original-rewritten)<1e-14,'named compact paths');corners++;
 return {original,rewritten,a,b,C,W};
}
for(let t=0;t<64;t++){
 const cache=new Map(), x=[2,3,4,5];
 const U=(i,x)=>{const b=i+'|'+x.join(',');if(!cache.has(b))cache.set(b,rq());return cache.get(b);};
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)if(i!==j&&i!==k&&j!==k)corner(U,i,j,k,x);
}
for(const kappa of [0,0.01,0.2,1,4,12,64,256])for(let t=0;t<6;t++){
 const a=rq(),b=rq(),C=rq(),n=rq(),f=W=>det(im(prod(W,a)),im(prod(W,b)),im(C));
 let z=0, pol=0, acc=0;
 for(let j=0;j<4096;j++){
   const th=Math.PI*(j+0.5)/4096, s=Math.sin(th), v=Math.cos(th), w=s*s*Math.exp(kappa*(v-1));
   z+=w;pol+=w*v;
   for(let i=1;i<4;i++)for(const sg of [-1,1])acc+=w/6*f(prod(n,sum(sc(I,v),sc(e[i],sg*s))));
 }
 const d=kappa?pol/(z*kappa):0.25;
 const pred=(1-4*d)*f(n)-2*d*dd(im(prod(inv(a),b)),im(C));
 ck(Math.abs(pred-acc/z)<6e-12,'sphere quadrature');moments++;
}
for(const t of [0.04,0.02,0.01,0.005,0.0025]){
 const x=[1,1,1,1], U=(i,_)=>ex(i===3?[0,0,0]:[1,2,3].map(j=>j===i+1?t:0));
 const {a,b,C,W}=corner(U,0,1,2,x), Us=[0,1,2,3].map(i=>U(i,x));
 let S=[0,0,0,0];
 for(let j=1;j<4;j++){
  const forward=prod(Us[j],inv(Us[0]),inv(Us[j]));
  const reverse=prod(inv(Us[j]),inv(Us[0]),Us[j]);
  S=sum(S,sum(inv(forward),inv(reverse)));
 }
 const n=sc(S,1/ns(S));
 ck(ns(diff(n,W))<=10*t**3,'axis force displacement');
 const ratio=2*det(im(prod(n,a)),im(prod(n,b)),im(C))/(16*t**6);
 ck(Math.abs(ratio-1)<7*t,'coherent thermal survivor');coherent++;
}
console.log({trace,corners,moments,coherent});
