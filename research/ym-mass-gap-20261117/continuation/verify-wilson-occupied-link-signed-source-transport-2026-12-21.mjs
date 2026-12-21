// Exact deterministic checks of cut-incidence and signed three-term transport.
import { strict as A } from 'node:assert';

let count=0, state=149n;
function ck(x){A.ok(x);count++}
function rnd(n){state=(state*48271n)%2147483647n;return Number(state%BigInt(n))}
const dot=(u,v)=>u.reduce((a,x,k)=>a+x*v[k],0n);
const norm=v=>dot(v,v);
const sum=v=>v.reduce((a,x)=>a+x,0n);
const sq=x=>x*x;
const plus=(u,v)=>u.map((x,k)=>x+v[k]);
const had=(u,v)=>u.map((x,k)=>x*v[k]);
const act=(M,v)=>M.map(row=>dot(row,v));

for(let t=0;t<1600;t++){
  const n=3+rnd(10), d=3+rnd(10), q=1+rnd(4), r=1+rnd(4);
  const levels=Array.from({length:d},()=>Array.from({length:n},()=>rnd(6)));
  const v=levels.map(()=>BigInt(rnd(11)-5)), w=levels.map(()=>BigInt(rnd(11)-5));
  const qx=(x,cut)=>levels.map(row=>BigInt(row[x]>=cut));
  const left=Array.from({length:n},(_,x)=>qx(x,q));
  const right=Array.from({length:n},(_,x)=>qx(x,r));
  const occ=(cut)=>BigInt(Math.max(...levels.map(row=>row.filter(k=>k>=cut).length)));
  const ell=BigInt(d*5);
  let a=0n,b=0n,c=0n,direct=0n;
  const L=[],R=[],LV=[],RW=[];
  for(let x=0;x<n;x++){
    const M=levels.map((u,i)=>levels.map((p,j)=>Math.abs(u[x]-p[x])<=1 ? BigInt(rnd(11)-5):0n));
    const Mt=M.map((_,i)=>M.map(row=>row[i]));
    // diagonal signed contraction on cut subspace, with multiplier at most 3
    const ev=had(v,left[x]).map(k=>k*BigInt(rnd(7)-3));
    const ew=had(w,right[x]).map(k=>k*BigInt(rnd(7)-3));
    const pa=act(M,ew), pb=act(Mt,ev);
    ck(pa.every((z,k)=>levels[k][x]>=r-1||z===0n));
    ck(pb.every((z,k)=>levels[k][x]>=q-1||z===0n));
    ck(norm(pa)<=ell*ell*norm(ew)); ck(norm(pb)<=ell*ell*norm(ev));
    L.push(norm(ev)); R.push(norm(ew)); LV.push(norm(had(v,qx(x,r-1)))); RW.push(norm(had(w,qx(x,q-1))));
    const aa=dot(v,pa),bb=dot(pb,w),cc=dot(ev,pa);
    const dd=dot(plus(v,ev),act(M,plus(w,ew)))-dot(v,act(M,w));
    ck(dd===aa+bb+cc);
    a+=aa;b+=bb;c+=cc;direct+=dd;
  }
  ck(a*a<=ell*ell*sum(LV)*sum(R));ck(b*b<=ell*ell*sum(L)*sum(RW));ck(c*c<=ell*ell*sum(L)*sum(R));
  ck(sum(L)<=9n*occ(q)*norm(v));ck(sum(R)<=9n*occ(r)*norm(w));
  ck(sum(LV)<=occ(r-1)*norm(v));ck(sum(RW)<=occ(q-1)*norm(w));
  ck(direct===a+b+c);
  const Q=occ(Math.min(q,r)-1);
  ck(sq(direct)<=sq(15n*ell*Q)*norm(v)*norm(w));
}
// Coherent repeated signed pieces can saturate spatial counting in the
// absence of the occupation cap, even though each single mark is bounded.
for(let n=1n;n<=128n;n++){
  const d=Array(Number(n)).fill(3n);
  ck(sum(d)===3n*n);
  ck(sq(sum(d))===9n*n*n);
}
// Adjacent-window allocation plus lower-floor cutoff (dyadic integer units).
for(let k=0n;k<=14n;k++) for(let j=0n;j<=64n;j++){
  const inv=2n**k, e0=19n, J=7n;
  let n=2n;
  while ((n*n-1n)*inv<e0*inv+j+2n || (n*(n+2n)-e0)*2n*inv<2n*j+1n+2n*inv*(J+inv)) n++;
  ck((n*n-1n)*inv>=e0*inv+j+2n);
  const d2=(n*(n+2n)-e0)*2n*inv-2n*j-1n;
  ck(d2>=2n*inv*(J+inv));
  ck(d2*d2>=4n*inv*inv*inv);
}
console.log(count+' exact assertions');
