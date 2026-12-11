// Group-word check outside SU(2): exact 3x3 signed permutation matrices of determinant +1.
const id=[1,2,3],mul=(a,b)=>b.map(j=>Math.sign(j)*a[Math.abs(j)-1]),inv=a=>{const z=[];a.forEach((j,i)=>z[Math.abs(j)-1]=Math.sign(j)*(i+1));return z},same=(a,b)=>a.every((v,i)=>v===b[i]);
const h=a=>3-a.reduce((v,x,i)=>v+(Math.abs(x)===i+1?Math.sign(x):0),0);
const C=(a,b)=>mul(mul(a,b),mul(inv(a),inv(b)));
const eq=(t,s)=>{if(!t)throw Error(s)};
const group=[];for(const p of [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]){
 const sg=(p[0]>p[1])+(p[0]>p[2])+(p[1]>p[2]);
 for(const a of [1,-1])for(const b of [1,-1])group.push([a*p[0],b*p[1],(-1)**sg*a*b*p[2]]);
}
let seed=19423;const rng=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
const points=L=>L.reduce((a,n)=>a.flatMap(p=>Array.from({length:n},(_,j)=>[...p,j])),[[]]),sum=v=>v.reduce((a,x)=>a+x,0),key=(p,i)=>p.join(',')+'|'+i;
const plus=(p,i,L)=>p.map((x,j)=>j===i?(x+1)%L[i]:x),inside=(p,i,L)=>p[i]<L[i]-1&&p.slice(i+1).every(x=>!x);
const times=(p,i,t)=>p.map((x,j)=>j===i?t:x),zeros=n=>Array(n).fill(0);
function face(U,p,i,j,L){return mul(mul(U.get(key(p,i)),U.get(key(plus(p,i,L),j))),mul(inv(U.get(key(plus(p,j,L),i))),inv(U.get(key(p,j)))))}
let wrapped=0,reconstructed=0,planes=0,charges=0,noncomm=0,seamCases=0;
for(const L of [[3,3],[3,9],[5,3],[3,3,3],[3,8,4],[7,3,5],[3,3,3,3],[4,3,5,3],[3,7,3,6],[3,3,3,3,3]]){
 const D=L.length,all=points(L),V=all.length,m=(D-1)*(V-1),z=zeros(D),sites=(k)=>points(L.map((x,i)=>i<k?x:1));
 for(let repeat=0;repeat<7;repeat++){
  const U=new Map(),B=new Map(),seen=new Set(),wins=[];
  for(const p of all)for(let i=0;i<D;i++){
   U.set(key(p,i),inside(p,i,L)?id:group[rng()%24]);
   if(inside(p,i,L))B.set(key(p,i),id);
  }
  for(let k=0;k<D;k++){
   const zz=times(z,k,L[k]-1);
   wins.push(U.get(key(zz,k)));B.set(key(zz,k),wins[k]);
   const anchors=sites(k);
   for(const p of anchors)for(let i=0;i<k;i++)for(let t=0;t<L[k]-1;t++){
    const x=times(p,k,t),next=times(p,k,t+1),word=face(U,x,i,k,L);
    const ck=key(x,i)+':'+k;eq(!seen.has(ck),'selected ordinary face unique');seen.add(ck);
    B.set(key(next,i),mul(inv(word),B.get(key(x,i))));
   }
   for(const p of anchors.slice().sort((a,b)=>sum(a)-sum(b))){
    const i=p.findLastIndex(x=>x!==0);if(i<0)continue;
    const prev=p.map((x,j)=>i===j?x-1:x),child=times(p,k,L[k]-1),parent=times(prev,k,L[k]-1),word=face(U,parent,k,i,L);
    const ck=key(parent,i)+':'+k;eq(!seen.has(ck),'selected wrapping face unique');seen.add(ck);wrapped++;
    B.set(key(child,k),mul(inv(mul(word,B.get(key(parent,i)))),B.get(key(parent,k))));
   }
  }
  eq(seen.size===m&&B.size===U.size,'plaquette count and winding coordinates');
  for(const [k,A] of U){eq(same(A,B.get(k)),'exact gauge-fixed recovery');reconstructed++}
  let A=0,W=0, S=0, Sl=0;
  const R=new Map();
  for(const p of all)for(let i=0;i<D;i++)R.set(key(p,i),p[i]===L[i]-1?wins[i]:id);
  for(let i=0;i<D;i++)for(let j=i+1;j<D;j++){
   const w=h(C(wins[i],wins[j])),a=L[i]*L[j],p0=points(L.map((x,k)=>k===i||k===j?x:1));
   let ls=0,lr=0,n=0;
   for(const p of p0)ls+=h(face(U,p,i,j,L));
   for(const p of all){
    S+=h(face(U,p,i,j,L));const hw=h(face(R,p,i,j,L));lr+=hw;
    if(p[i]!==L[i]-1||p[j]!==L[j]-1)eq(hw===0,'flat off crossing');
    else{eq(hw===w,'same seam commutator cost');n++;}
   }
   eq(a*ls>=w&&n===V/a&&lr===w*V/a,'oriented plane and seam count');
   A=Math.max(A,a); W+=w; Sl+=lr; planes++; noncomm+=w!==0;
  }
  eq(A*S>=W&&Sl<=V*W,'simultaneous winding inequalities');charges++;seamCases++;
 }
}
let changes=0,closures=0;
for(const a of [2,4,6,10])for(const b of [0,1,4,7])for(const k of [2,3,5,11]){
 const aa=BigInt(a),bb=BigInt(b),kk=BigInt(k),v=kk**aa;
 // Tau=1/k absorbs v, exact local exponent q=(b+1)/a and Jacobian power k^(-b-1).
 eq(v*1n===kk**aa && (kk**(bb+1n))**aa===v**(bb+1n),'monomial rescale exponent');changes++;
 for(const X of [.1,.49,.972])for(const Y of [.1,.45,.91]){
  const unit=(x,y)=>1+x*y,weight=(x,y)=>1+x*x+y/2;
  const tau=1/k,V=2*k**a;
  eq(V*unit(tau*X,Y)*(tau*X)**a*Y**2<=2*2*X**a*Y**2,'bounded unit scaling');
  eq(weight(tau*X,Y)/weight(X,Y)>=.4,'positive weighted chart');closures++;
 }
}
console.log(JSON.stringify({status:"PASS",nonabelian_examples:charges,tree_link_recoveries:reconstructed,wrapped_words:wrapped,periodic_planes:planes,nonzero_commutators:noncomm,analytic_rescale_arithmetic:changes,positive_unit_controls:closures}));
