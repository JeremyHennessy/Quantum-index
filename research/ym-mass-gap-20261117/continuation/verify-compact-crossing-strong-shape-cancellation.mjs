import assert from 'node:assert/strict';
const geometry=(()=>{

const D=Array.from({length:4},(_,i)=>Array.from({length:13},(_,j)=>Number(j===4+i||j===9+i)-Number(j===i||j===5+i)));
const J=[[56,15,4,1],[15,60,16,4],[4,16,60,15],[1,4,15,56]];
const dot=(a,b)=>a.reduce((x,v,i)=>x+v*b[i],0), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sc=(a,s)=>a.map(v=>v*s), add=(a,b)=>a.map((v,i)=>v+b[i]);
const lin=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const root=D.map((_,i)=>lin(13,j=>Number(j<i||j===4+i)));
const L=D.map((_,i)=>lin(13,j=>Number(j===9+i)));
const A=D.map((d,i)=>add(sc(d,-1),sc(root[i],2))),B=D.map((d,i)=>add(sc(d,2),sc(root[i],-6)));
const soft=[[0,1,1,0],[0,1,-1,0]], h=[[4,-1,-1,4],[4,-1,1,-4]];
const pull=d=>lin(13,j=>dot(J.map(x=>dot(x,d)),D.map(x=>x[j])));
const hv=h.map(pull);
// Pull scaled leg amplitudes out of each homogeneous coefficient; the remaining arithmetic is integral.
function qeval(U,V){
 const m=lin(4,i=>lin(3,c=>soft[0][i]*U[c]+soft[1][i]*U[3+c]));
 const d=lin(3,c=>lin(4,i=>soft[0][i]*V[c]+soft[1][i]*V[c+3]));
 const means=d.map(pull);
 const am=A.map(a=>means.map(w=>dot(a,w))), bm=B.map(a=>means.map(w=>dot(a,w))), lm=L.map(a=>means.map(w=>dot(a,w)));
 const G=lin(13,j=>[0,1,2].map(c=>m.reduce((s,u,i)=>s+L[i][j]*cross(u,am[i])[c]+A[i][j]*cross(lm[i],u)[c],0)));
 const q=G.reduce((s,z)=>s+dot(z,z),0), r=hv.reduce((r,h)=>r+[0,1,2].reduce((s,c)=>s+dot(h,G.map(a=>a[c]))**2,0),0);
 const l=m.reduce((z,u,i)=>z+dot(lm[i],cross(u,cross(u,bm[i]))),0);
 const k=m.reduce((z,u,i)=>z+dot(cross(u,am[i]),cross(u,am[i])),0);
 return [BigInt(3*q-2*l-3*k)*8n*209n**2n-3n*BigInt(r),6n*BigInt(r)];
}
const S=[],T=[];
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 S.push([[i,i,3+j,3+j],1]);
 T.push([[i,i,3+j,3+j],-1],[[i,j,3+i,3+j],3]);
}
function source(X,Y){
 const all=new Map();
 for(const [x,a]of X)for(const [y,b]of Y){
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=0;k<4;k++)for(let l=0;l<4;l++)if(k!==l&&x[i]===y[k]&&x[j]===y[l]){
    const u=[...x.filter((_,r)=>r!==i&&r!==j),...y.filter((_,r)=>r!==k&&r!==l)], si=[-1,-1,1,1];
    for(let r=0;r<4;r++)for(let s=r+1;s<4;s++){
      const p=u.filter((_,a)=>a!==r&&a!==s).sort(),q=[u[r],u[s]].sort();
      const id=[p.join(''),q.join('')].join(':');
      all.set(id,(all.get(id)||0)+a*b*si[r]*si[s]*(p[0]===p[1]?2:1)*(q[0]===q[1]?2:1));
    }
  }
 }
 return [...all].filter(x=>x[1]);
}
const sS=source(S,S),sT=source(S,T),tT=source(T,T);

function geomExact(){
 const unit=(i,j)=>lin(6,k=>Number(i===k)+(i!==j?Number(j===k):0));
 const cache=new Map();
 const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
 const times=(a,s)=>[a[0]*s,a[1]*s];
 const f=(p,r)=>{
  const k=p+':'+r;if(cache.has(k))return cache.get(k);
  const z=qeval(unit(+p[0],+p[1]),unit(+r[0],+r[1]));cache.set(k,z);return z;
 };
 const cut=(p,r)=>{
  const minus=(z,a)=>plus(z,times(a,-1n));
  let y=f(p,r);
  if(p[0]!==p[1])for(const a of p)y=minus(y,f(a+a,r));
  if(r[0]!==r[1])for(const a of r)y=minus(y,f(p,a+a));
  if(p[0]!==p[1]&&r[0]!==r[1])for(const a of p)for(const b of r)y=plus(y,f(a+a,b+b));
  return y;
 };
 return [sS,sT,tT].map(col=>{
  const ans=[[0n,0n],[0n,0n]];
  for(const [k,v]of col){
   const [u,w]=k.split(':'),ex=[...u].filter(x=>+x<3).length+3*[...w].filter(x=>+x<3).length;
   if(ex%2)throw Error('odd per-mode legs');
   const a=ex/2,b=4-a;
   const coeff=BigInt(v)*11n**BigInt(a>>1)*19n**BigInt(b>>1);
   // a_freq^a b_freq^b; common denominator 16, odd case carries sqrt(209).
   const c=cut(u,w);ans[a%2]=plus(ans[a%2],times(c,coeff));
  }
  return ans;
 });
}

return geomExact();})();
const virtual=(()=>{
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


const p8=Array.from({length:12},(_,i)=>8**i);
const ns=(n,i)=>Math.floor(n/p8[i])%8;
const put=(m,k,x)=>m.set(k,(m.get(k)||0n)+x);
const SV=new Map(),TV=new Map();
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 put(SV,2*p8[i]+2*p8[3+j],1n);
 put(TV,2*p8[i]+2*p8[3+j],-1n);
 put(TV,p8[i]+p8[j]+p8[3+i]+p8[3+j],3n);
}
const cols=[[0,1,1,0],[0,1,-1,0],[4,-1,-1,4],[4,-1,1,-4]];
function vectors(s){
 const o=Array.from({length:3},()=>Array.from({length:2},()=>Array.from({length:2},()=>new Map())));
 const H=(x,m,c,i)=>{const a=new Map(),b=3*m+c;for(const [k,v]of x){
   const z=v*BigInt(cols[m][i]),n=ns(k,b);if(!z)continue;
   put(a,k+p8[b],z);if(n)put(a,k-p8[b],z*BigInt(n));
 }return a;};
 const nn=(k,m)=>[0,1,2].reduce((x,c)=>x+ns(k,3*m+c),0);
 for(const [r,t]of triples.entries())for(const [a,b,c,sg]of pp3)for(let h=2;h<4;h++)for(let j=0;j<3;j++)for(const l of [0,1])for(const m of [0,1]){
  const cc=[a,b,c],mm=[l,m];mm.splice(j,0,h);
  let z=s;
  for(let i=0;i<3;i++)if(t[i]>=4)z=H(z,mm[i],cc[i],t[i]-4);
  for(const w of [0,1]){
   let y=new Map([...z].map(([k,v])=>[k,-v*BigInt(nn(k,w))]));
   for(let i=0;i<3;i++)if(t[i]<4)y=H(y,mm[i],cc[i],t[i]);
   for(const [k,v]of y)put(o[l+m][w][Number(t[j]>=4)],k,BigInt(reduced[t.join('')]*sg)*v);
  }
 }
for(const k of [0,1,2])for(const w of [0,1]){const [a,b]=o[k][w];for(const n of new Set([...a.keys(),...b.keys()]))assert.equal((a.get(n)||0n)+(b.get(n)||0n),0n);}
 for(const [k,w] of [[0,1],[2,0]])assert.ok([...o[k][w][0].values()].every(x=>x===0n));
 return [o[0][0][0],o[1][0][0],o[1][1][0],o[2][1][0]];
}
const va=vectors(SV),vb=vectors(TV),fa=[1n,1n,2n,6n,24n,120n,720n,5040n];
function gram(a,b){
 const ip=(x,y)=>[...x].reduce((z,[k,v])=>z+v*(y.get(k)||0n)*p8.reduce((s,_,i)=>s*fa[ns(k,i)],1n),0n);
 // Frequency fourth powers have common denominator 16; same and cross soft sectors are disjoint.
 return [121n*ip(a[0],b[0])+209n*(ip(a[0],b[3])+ip(a[3],b[0])+ip(a[1],b[2])+ip(a[2],b[1]))+361n*ip(a[3],b[3]),11n*ip(a[1],b[1])+19n*ip(a[2],b[2])];
}
const vExact=[gram(va,va),gram(va,vb),gram(vb,vb)];

return vExact;})();

const D=16n*768n*209n**4n;
const mul=6n*209n**2n;
const mat=geometry.map((row,i)=>row.map(([n,k],j)=>[n,k+mul*virtual[i][j]]));
assert.deepEqual(mat[1].map(a=>a[1]),[0n,0n]); // equal virtual and direct off-diagonal adjustments
assert.deepEqual(mat[0].map((a,j)=>5n*a[1]-mat[2][j][1]),[0n,0n]); // scalar q-dependence
assert.deepEqual(geometry[1],[[0n,0n],[86379519959040n,100963075276800n]]);
const aa=Math.sqrt(11)/2,bb=Math.sqrt(19)/2;
const val=(i)=>Number(mat[i][0][0])+Math.sqrt(209)*Number(mat[i][1][0]);
const di=(aa*aa+bb*bb)/16-7*aa*bb/36+(val(0)/36-val(2)/180)/Number(D);
const off=Math.sqrt(5)*aa*bb/9+val(1)/(6*Math.sqrt(180)*Number(D));
assert.ok(Math.abs(di+1.1268378143637)<1e-12);
assert.ok(off>1.559609&&off<1.559610);
console.log({numerators:mat.map(r=>r.map(x=>x.map(String))),diagonalDifference:di,offDiagonal:off});
