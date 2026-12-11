// Independent exact cubical controls. Run: node verify-wilson-current-capped-flux.mjs
// Proof variables are dual cells. All incidence calculations are mod 2.
const D = 4;
const pairs = [3,5,6,9,10,12];
const dirs = m => Array.from({length:D}, (_,i)=>i).filter(i=>m&(1<<i));
const id = (x,m)=>x.join(",")+";"+m;
const dec = k => {const [x,m]=k.split(";");return [x.split(",").map(Number),Number(m)];};
const mod = (n,L)=>((n%L)+L)%L;
const plus = (x,i,d=1)=>x.map((a,j)=> a+(i===j?d:0));
const key = (x,m,L)=>id(L?x.map(y=>mod(y,L)):x,m);
function add(A,k){if(A.has(k))A.delete(k);else A.add(k);}
function xor(A,B){const C=new Set(A);for(const k of B)add(C,k);return C;}
function boundary(A,L=null){
  const out=new Set();
  for(const k of A){const [x,m]=dec(k);for(const d of dirs(m)){
    const t=m^(1<<d);
    add(out,key(x,t,L));add(out,key(plus(x,d),t,L));
  }}
  return out;
}
function sweep(A,axis,a, reverse=false){
  const P=new Set(), H=new Set();
  for(const k of A){const [x,m]=dec(k);if(m&(1<<axis))continue;
    const p=x.slice();p[axis]=a;add(P,id(p,m));
    for(let v=Math.min(a,x[axis]);v<Math.max(a,x[axis]);v++){
      const y=x.slice();y[axis]=v;add(H,id(y,m|(1<<axis)));
    }
  }
  return [P,H];
}
function fill(C,reverse=false){
  if(boundary(C).size)throw Error("not a cycle");
  const vertices=[...C].flatMap(k=>{const[x,m]=dec(k);return [x,plus(x,dirs(m)[0])];});
  let Q=C, S=new Set();
  for(const i of reverse?[3,2,1,0]:[0,1,2,3]){
    const a=(reverse?Math.max:Math.min)(...vertices.map(x=>x[i]));
    const [P,H]=sweep(Q,i,a);S=xor(S,H);Q=P;
  }
  if(Q.size||xor(boundary(S),C).size)throw Error("bad sweep");
  return S;
}
function cap(I,L,R,reverse=false){
  const C=boundary(I,L), S=new Set(), seen=new Set(), buckets=new Map();
  const es=[...C].sort();
  for(const k of es){const[x,m]=dec(k),d=dirs(m)[0];
    for(const v of [x,plus(x,d)]){
      const b=key(v,0,L);if(!buckets.has(b))buckets.set(b,[]);
      buckets.get(b).push([k, v===x?0:1]);
    }
  }
  let components=0;
  for(const rk of es){
    if(seen.has(rk))continue;
    const [start]=dec(rk), v0=key(start,0,L);
    const lifted=new Map([[v0,start]]), V=[v0], Z=new Set();
    for(let j=0;j<V.length;j++){
      const v=V[j],x=lifted.get(v);
      for(const [k,atEnd] of buckets.get(v)){
        const [,m]=dec(k),d=dirs(m)[0], ori=atEnd?-1:1;
        const y=plus(x,d,ori),w=key(y,0,L);
        if(!lifted.has(w)){lifted.set(w,y);V.push(w);}
        else if(id(y,0)!==id(lifted.get(w),0))return {long:true};
        if(!seen.has(k)){seen.add(k);Z.add(id(atEnd?y:x,m));}
      }
    }
    if(Z.size>=R)return {long:true};
    components++;
    for(const k of fill(Z,reverse)){
      const [x,m]=dec(k);add(S,key(x,m,L));
    }
  }
  if(xor(boundary(S,L),C).size)throw Error("bad periodic cap");
  return {long:false,components,currents:C.size,closed:xor(I,S)};
}
function flux(I){
  if(!I)return null;
  let f=0;
  for(const k of I){const [x,m]=dec(k);
    if(dirs(m).every(i=>x[i]===0))f^=(1<<pairs.indexOf(m));
  }
  return f;
}
function sheet(L,m,x){
  const [d,e]=dirs(m), A=new Set();
  for(let i=0;i<L;i++)for(let j=0;j<L;j++){
    const y=x.slice();y[d]=i;y[e]=j;A.add(key(y,m,L));
  }
  return A;
}
let seed=15890231;
const pick = n => { seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)%n;};
const check = (a,n)=>{if(!a)throw Error(n);};
const L=16,R=16,hits={local:0,orientation:0,alternate_cap:0,center_lift:0,actual_U1:0,actual_charged:0,length_cutoff:0};
for(let step=0;step<240;step++){
  const anchor=[L-1,(step*13)%L,L-1,step%L];
  const I=new Set(), A=new Set();
  for(let v=0;v<3;v++){
    const x=anchor.map(a=>a+pick(2));
    add(I,key(x,pairs[pick(6)],L));
    add(A,key(x,[7,11,13,14][pick(4)],L));
  }
  const r=cap(I,L,R),r2=cap(I,L,R,true);
  check(!r.long && flux(r.closed)===0 && !boundary(r.closed,L).size,"local residual");
  hits.local++;
  check(!r2.long && flux(r.closed)===flux(r2.closed),"alternate cap");
  hits.alternate_cap++;
  for(const m of pairs){
    const J=xor(I,sheet(L,m,[1,2,3,4])), s=cap(J,L,R);
    check(!s.long && s.currents===r.currents && flux(s.closed)===(1<<pairs.indexOf(m)),"wrapped flux plus local current");
    hits.orientation++;
    const z=cap(xor(J,boundary(A,L)),L,R);
    check(!z.long && z.currents===s.currents && flux(z.closed)===flux(s.closed),"center lift invariance");
    hits.center_lift++;
  }
}
check(cap(new Set([key([0,0,0,0],3,L)]),L,4).long,"exact current length cutoff");
check(!cap(new Set([key([0,0,0,0],3,L)]),L,5).long,"current below cutoff");
hits.length_cutoff=2;
// Actual commuting compact SU(2) fields, integer phases mod 13 in one U(1).
// Generate only plaquettes incident on the perturbed links, exactly.
for(let trial=0;trial<192;trial++){
  const phi=new Map(), plist=new Set(), a=[L-1,(trial*7)%L,L-1,trial%L];
  for(let z=0;z<5;z++){const m=1<<pick(4), x=a.map(u=>u+pick(2));phi.set(key(x,m,L),1+pick(12));}
  for(const k of phi.keys()){
    const [x,m]=dec(k), i=dirs(m)[0];
    for(let j=0;j<D;j++)if(j!==i){const p=m|(1<<j);plist.add(key(x,p,L));plist.add(key(plus(x,j,-1),p,L));}
  }
  const I=new Set();
  for(const k of plist){
    const[x,P]=dec(k),[i,j]=dirs(P), get=(y,d)=>phi.get(key(y,1<<d,L))??0;
    const p=mod(get(x,i)+get(plus(x,i),j)-get(plus(x,j),i)-get(x,j),13);
    if(p>=4&&p<=9){
      const Q=15^P;let y=x.slice();for(const d of dirs(Q))y=plus(y,d,-1);
      I.add(key(y,Q,L));
    }
  }
  const t=cap(I,L,127);
  check(!t.long&&flux(t.closed)===0&&!boundary(t.closed,L).size,"actual compact local field");
  hits.actual_U1++;if(t.currents)hits.actual_charged++;
}
check(hits.actual_charged>0,"no genuine nonzero currents reached");
// Sparse far-separated groups: test exact decomposition before taking homology.
// The radius is parameterized separately from the geometry of the first fixtures.
const L2=512, R2=20, radius=4*(R2+1);
for(let trial=0;trial<96;trial++){
  const X=new Set(),Y=new Set();
  const origins=[[L2-1,1,2,3],[L2/2,173,2,3]];
  for(const [i,A] of [X,Y].entries()){
    const v=origins[i].map((a,d)=>a+(trial*3+d)%L2);
    for(let j=0;j<3;j++)add(A,key(v.map(a=>a+pick(2)),pairs[pick(6)],L2));
  }
  const dwrap=(a,b)=>Math.min(mod(a-b,L2),mod(b-a,L2));
  for(const a of X)for(const b of Y){
    const[x]=dec(a),[y]=dec(b);
    check(Math.max(...x.map((z,i)=>dwrap(z,y[i])))>radius,"groups actually separated");
  }
  const getV=C=>new Set([...boundary(C,L2)].flatMap(k=>{
    const[x,m]=dec(k);return [key(x,0,L2),key(plus(x,dirs(m)[0]),0,L2)];
  }));
  const VX=getV(X),VY=getV(Y);
  check([...VX].every(v=>!VY.has(v)),"one current component in two groups");
  const x=cap(X,L2,R2),y=cap(Y,L2,R2),xy=cap(xor(X,Y),L2,R2);
  check(!x.long&&!y.long&&!xy.long,"short far groups");
  check(!xor(xor(x.closed,y.closed),xy.closed).size,"exact local capping partition");
  check(flux(xy.closed)===0,"far local pieces homologically trivial");
}
hits.grouped_partition=96;

console.log(JSON.stringify(hits));
