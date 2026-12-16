const all=[];for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)all.push([i,j,k]);
const dims=[2,1,1], pkey=p=>p.join(""), edge=(p,a)=>pkey(p)+":"+a, plus=(p,a)=>p.map((v,k)=>v+(k===a));
const edges=[],faces=[];
for(const p of all){
 for(let a=0;a<3;a++)if(p[a]<dims[a])edges.push([p,a]);
 for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(p[a]<dims[a]&&p[b]<dims[b]){
  const f=[[edge(p,a),1],[edge(plus(p,a),b),1],[edge(plus(p,b),a),-1],[edge(p,b),-1]];
  const x=p[0], side=a===0;
  faces.push({f,u:side?(x===0?1:0):x===0?-1:x===1?-0.5:0,
   v:side?(x===1?1:0):x===2?-1:x===1?-0.5:0});
 }
}
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const F=(n,d=1n)=>{if(!n)return [0n,1n];const g=gcd(n,d)*(d<0n?-1n:1n);return [n/g,d/g]};
const rat=n=>F(BigInt(2*n),2n), pf=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),
 nf=a=>[-a[0],a[1]], tf=(a,b)=>F(a[0]*b[0],a[1]*b[1]), P=(...xs)=>xs.reduce(tf), S=(...xs)=>xs.reduce(pf);
const aux=n=>[rat(n),rat(0),rat(0),rat(0)], add=(a,b)=>a.map((v,i)=>pf(v,b[i])), neg=a=>a.map(nf),
mul=(a,b)=>[P(a[0],b[0]),S(P(a[0],b[1]),P(a[1],b[0])),S(P(a[0],b[2]),P(a[2],b[0])),S(P(a[0],b[3]),P(a[1],b[2]),P(a[2],b[1]),P(a[3],b[0]))];
function inv(a){const t=F(a[0][1],a[0][0]);return [t,nf(P(a[1],t,t)),nf(P(a[2],t,t)),S(P(rat(2),a[1],a[2],t,t,t),nf(P(a[3],t,t)))]}
function moment(chords,u,v,deriv){
 const n=chords.length,A=Array.from({length:n},(_,i)=>Array.from({length:2*n},(_,j)=>aux(+(j===i+n))));
 const ts=[];
 for(const {f,u:mu,v:mv} of faces){
  const L=f.map(([k,s])=>[chords.indexOf(k),s]).filter(([i])=>i>=0), t=[rat(1+u*mu+v*mv),rat(deriv?mu:0),rat(deriv?mv:0),rat(0)];
  for(const [i,s] of L)for(const [j,r] of L)A[i][j]=add(A[i][j],mul(aux(s*r),t));
  for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++)for(let c=b+1;c<L.length;c++)
   ts.push([[L[a][0],L[b][0],L[c][0]],mul(t,aux(L[a][1]*L[b][1]*L[c][1]))]);
 }
 for(let i=0;i<n;i++){const r=inv(A[i][i]);A[i]=A[i].map(x=>mul(x,r));for(let j=0;j<n;j++)if(j!==i){const x=A[j][i];A[j]=A[j].map((v,k)=>add(v,neg(mul(x,A[i][k]))));}}
 let out=aux(0);
 for(const [I,a] of ts)for(const [J,b] of ts){
  let d=aux(0);
  for(const [s,p,q,r] of [[1,0,1,2],[1,1,2,0],[1,2,0,1],[-1,1,0,2],[-1,2,1,0],[-1,0,2,1]])
   d=add(d,mul(aux(s),mul(A[I[0]][J[p]+n],mul(A[I[1]][J[q]+n],A[I[2]][J[r]+n]))));
  out=add(out,mul(mul(a,b),d));
 }
 return mul(aux(3),out)
}

const A=["100:2","001:1","100:1","100:0","111:0","110:0","011:0","200:2","110:2"],
B=["001:1","101:1","210:2","200:2","200:1","201:1","011:0","100:1","100:2"];
const expect=[];
for(const chords of [A,B]){
 const tree=edges.filter(([p,a])=>!chords.includes(edge(p,a))), seen=new Set(["000"]);
 for(let k=0;k<12;k++)for(const [p,a] of tree){const x=pkey(p),y=pkey(plus(p,a));if(seen.has(x)||seen.has(y)){seen.add(x);seen.add(y)}}
 if(tree.length!==11||seen.size!==12)throw Error("invalid tree");
 expect.push(moment(chords,0,0,true).map(([n,d])=>n+"/"+d).join(","));
}
const known=["348/35,-13851/1225,7779/1225,-458907/85750","438/35,-11316/1225,-27906/1225,1175043/85750"];if(expect.some((x,i)=>x!==known[i]))throw Error(expect);console.log(expect);
