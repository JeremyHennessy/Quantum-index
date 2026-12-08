// Integer numerators and positive denominators, no floating point.
let seed=47n, checks=0;
const draw=()=>{seed=48271n*seed%2147483647n;return seed%12n-6n};
const dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0n);
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const scale=(v,k)=>v.map(x=>x*k);
function mul([a,d],[b,e]){
 const av=a.slice(1),bv=b.slice(1),c=cross(av,bv);
 return [[a[0]*b[0]-dot(av,bv),...c.map((x,i)=>x+a[0]*bv[i]+b[0]*av[i])],d*e];
}
const inv=([a,d])=>[[a[0],...scale(a.slice(1),-1n)],d];
const neg=([a,d])=>[scale(a,-1n),d];
const one=[[1n,0n,0n,0n],1n];
function at(axis,r){const a=[1n-r*r,0n,0n,0n];a[axis]=2n*r;return [a,1n+r*r];}
const prod=(...args)=>args.reduce(mul,one);
function comm(a,b){return prod(a,b,inv(a),inv(b));}
function eq(a,b){if(a!==b)throw Error(String(a)+' != '+String(b));checks++;}
function defect([a,d]){return [d-a[0],d];}
function cmp([a,b],[c,d]){eq(a*d,c*b);}
for(let j=0;j<150;j++){
 const C=[at(3,draw()),at(1,draw()),at(2,draw()),one],n=3+j%5,gs=Array.from({length:n},()=>at(3,draw()));
 function G(t){return Math.floor(t/n)%2?neg(gs[t%n]):gs[t%n];}
 function link(t,k){return prod(G(t),C[k],inv(G(t+(k===0?1:0))));}
 for(let i=0;i<4;i++)for(let k=i+1;k<4;k++){
  const [l,d]=C[i],[r,e]=C[k];
  cmp(defect(comm(C[i],C[k])),[2n*dot(l.slice(1),l.slice(1))*dot(r.slice(1),r.slice(1)),d*d*e*e]);
  for(let t=0;t<n;t++){
   const F=prod(link(t,i),link(t+(i===0?1:0),k),inv(link(t+(k===0?1:0),i)),inv(link(t,k)));
   cmp(defect(F),defect(comm(C[i],C[k])));
  }
 }
 let loop=one;for(let t=0;t<n;t++)loop=mul(loop,link(t,0));
 let base=one;for(let t=0;t<n;t++)base=mul(base,C[0]);
 eq(loop[0][0]*base[1],-base[0][0]*loop[1]);
}
console.log({checks,compactConfigurations:150});