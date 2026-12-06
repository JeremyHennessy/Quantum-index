import assert from 'node:assert/strict';
const d=209, inv=[[56,15,4,1],[15,60,16,4],[4,16,60,15],[1,4,15,56]];
for(let i=0;i<4;i++)for(let j=0;j<4;j++)
 assert.equal(4*inv[i][j]-(inv[i-1]?.[j]||0)-(inv[i+1]?.[j]||0),i===j?d:0);
const add=(a,b)=>a.map((z,i)=>z+b[i]), scale=(a,s)=>a.map(z=>z*s);
const unit=i=>Array.from({length:8},(_,k)=>k===i?d:0);
const H=inv.map(r=>[...r.map(i=>-i),...r]); // C^-1(y-x), times 209
const bottom=H.map(a=>scale(a,-1));
const vert=[...H.map((a,i)=>i?add(a,scale(H[i-1],-1)):a),scale(H[3],-1)];
const paths=vert.map((s,i)=>[...bottom.slice(0,i),s]);
const det=(a,b,c,i,j,k)=>a[i]*(b[j]*c[k]-b[k]*c[j])-a[j]*(b[i]*c[k]-b[k]*c[i])+a[k]*(b[i]*c[j]-b[j]*c[i]);
const triples=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)triples.push([i,j,k]);
const coeff=Array(triples.length).fill(0);
for(let f=0;f<4;f++){
 const word=[scale(unit(f),-1),...paths[f].slice().reverse().map(a=>scale(a,-1)),unit(4+f),...paths[f+1]];
 assert.deepEqual(word.reduce(add),H[f]);
 for(let i=0;i<word.length;i++)for(let j=i+1;j<word.length;j++)for(const [l,t] of triples.entries())
   coeff[l]-=det(H[f],word[i],word[j],...t);
}
const exact=Object.fromEntries(triples.map((t,i)=>[t.join(''),coeff[i]]));
const parity=a=>a.reduce((v,z,i)=>v+a.slice(i+1).filter(s=>s<z).length,0)%2?-1:1;
for(const t of triples){
 const ss=t.map(i=>(i+4)%8);
 assert.equal(exact[t.join('')],parity(ss)*exact[ss.sort((a,b)=>a-b).join('')]);
}
const g=(a,b)=>b?g(b,a%b):Math.abs(a);
const gcd=coeff.reduce(g,0);
const reduced=Object.fromEntries(Object.entries(exact).filter(([,v])=>v).map(([k,v])=>[k,v/gcd]));

// Leading two-soft/one-high coefficient: evaluate separately for a
// high operator on the left (factor 1) or right (factor q_H).
const leads=[];
for(const hh of [[4,-1,-1,4],[4,-1,1,-4]]){
 const soft0=[0,1,1,0],soft1=[0,1,-1,0],lead=[0,0];
 for(const [r,tri] of triples.entries()){
   for(let h=0;h<3;h++){
      const t=tri.map(j=>j%4);
      const ss=[0,1,2].filter(i=>i!==h), [i,j]=ss;
      const sign=h===1?-1:1;
      lead[Number(tri[h]>=4)]+=coeff[r]*sign*hh[t[h]]*(soft0[t[i]]*soft1[t[j]]-soft1[t[i]]*soft0[t[j]]);
   }
 }
 assert.deepEqual(lead,[0,0]);
 leads.push(lead);
}

const even=[4,-1,-1,4], odd=[4,-1,1,-4], leadOne=[];
const pp3=[[0,1,2,1],[1,2,0,1],[2,0,1,1],[0,2,1,-1],[2,1,0,-1],[1,0,2,-1]];
for(const sf of [[0,1,1,0],[0,1,-1,0]]){
 const k=[0,0,0],vs=[sf,even,odd];
 for(const [r,t] of triples.entries())for(const [i,j,l,sg] of pp3){
   const a=[i,j,l], count=a.reduce((s,n,h)=>s+Number(n!==0&&t[h]>=4),0);
   k[count]+=sg*coeff[r]*a.reduce((s,n,h)=>s*vs[n][t[h]%4],1);
 }
 assert.deepEqual(k,[0,0,0]);
 leadOne.push(k);
}
console.log({leading:leads,leadOne});

const Q=10n**32n, zero=[0n,0n], one=[Q,Q];
const I=n=>[BigInt(n)*Q,BigInt(n)*Q], fdiv=(a,b)=>a/b-(a%b<0n?1n:0n), cdiv=(a,b)=>-fdiv(-a,b);
const ia=(a,b)=>[a[0]+b[0],a[1]+b[1]], neg=a=>[-a[1],-a[0]], sub=(a,b)=>ia(a,neg(b));
const ord=a=>a.sort((x,y)=>x<y?-1:x>y?1:0);
const mm=(a,b)=>{const r=ord(a.flatMap(x=>b.map(y=>x*y)));return [fdiv(r[0],Q),cdiv(r[3],Q)];};
const id=(a,b)=>{assert.ok(b[0]>0n);return mm(a,[fdiv(Q*Q,b[1]),cdiv(Q*Q,b[0])]);};
const sqrtn=n=>{if(n<2n)return n;let a=n,b=(a+1n)/2n;while(b<a){a=b;b=(a+n/a)/2n;}return a;};
const root=a=>[sqrtn(a[0]*Q),sqrtn(a[1]*Q)+1n], sc=(a,n)=>mm(a,I(n));
const rat=(a,b)=>id(I(a),I(b));
const ab=[id(root(I(11)),I(2)),id(root(I(19)),I(2))], qH=sub(I(3),sc(root(I(2)),2)), hh=root(id(one,sc(root(I(2)),2)));
const cols=[[0,1,1,0].map(n=>sc(id(root(ab[0]),I(2)),n)),[0,1,-1,0].map(n=>sc(id(root(ab[1]),I(2)),n)),
    [4,-1,-1,4].map(n=>sc(id(hh,I(4)),n)),[4,-1,1,-4].map(n=>sc(id(hh,I(4)),n))];
const p8=Array.from({length:12},(_,i)=>8**i), occ=(b,i)=>Math.floor(b/p8[i])%8;
const put=(z,n,w)=>z.set(n,ia(z.get(n)||zero,w));
const S=new Map(), T=new Map(), w= id(one,root(I(180)));
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 put(S,2*p8[i]+2*p8[3+j],rat(1,6));
 put(T,2*p8[i]+2*p8[3+j],neg(w));
 put(T,p8[i]+p8[j]+p8[3+i]+p8[3+j],sc(w,3));
}
function mulH(M,mi,face,c){
 const i=mi*3+c, out=new Map();
 for(const [k,x] of M){const v=mm(x,cols[mi][face]);put(out,k+p8[i],v);const j=occ(k,i);if(j)put(out,k-p8[i],sc(v,j));}
 return out;
}
const count=(k,i)=>[0,1,2].reduce((s,c)=>s+occ(k,3*i+c),0);
function limitVector(state){
 const out=new Map();
 for(const [r,ts] of triples.entries())for(const [c1,c2,c3,sg] of pp3)for(const h of [2,3])for(let slot=0;slot<3;slot++)for(const s0 of [0,1])for(const s1 of [0,1]){
  const ms=[s0,s1], cs=[c1,c2,c3];ms.splice(slot,0,h);
  let z=state;
  for(let i=0;i<3;i++)if(ts[i]>=4)z=mulH(z,ms[i],ts[i]-4,cs[i]);
  z=new Map([...z].map(([k,v])=>[k, mm(v,neg(mm(ia(sc(ab[0],count(k,0)),sc(ab[1],count(k,1))),count(k,2)+count(k,3)?qH:one)))]));
  for(let i=0;i<3;i++)if(ts[i]<4)z=mulH(z,ms[i],ts[i],cs[i]);
  const co=rat(sg*reduced[ts.join('')],209);for(const [k,v] of z)put(out,k,mm(co,v));
 }
 return out;
}
const fa=[1,1,2,6,24,120,720,5040], norm=k=>p8.reduce((p,_,i)=>p*fa[occ(k,i)],1);
const sv=limitVector(S),tv=limitVector(T);
let vST=zero;for(const [k,v]of sv)vST=ia(vST,sc(mm(v,tv.get(k)||zero),norm(k)));
vST=id(vST,sub(one,qH));
const geomG=(k,l,N,R)=>mm(id(mm(ab[k],mm(ab[l],ab[l])),I(8)),sub(rat(N,6*209**2),mm(root(I(2)),rat(R,32*209**4))));
const geom=mm(id(I(80),root(I(180))),ia(mm(ab[1],geomG(0,1,-1936,338265664)),mm(ab[0],geomG(1,0,40432,1009205824))));
const spatial=id(mm(root(I(5)),mm(ab[0],ab[1])),I(9));
const total=ia(ia(geom,spatial),vST);
const within=(m,x,y)=>assert.ok(m[0]>rat(x,1000000)[1]&&m[1]<rat(y,1000000)[0]);
within(vST,-113256,-113255);within(geom,774908,774909);within(total,1559609,1559610);
console.log({interval_32_decimal_numerators:{geometry:geom.map(String),spatial:spatial.map(String),virtual:vST.map(String),total:total.map(String)},vectors:[sv.size,tv.size],certified:[1.559609,1.559610]});
