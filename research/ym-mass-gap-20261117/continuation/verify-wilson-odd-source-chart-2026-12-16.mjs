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
const aux=n=>[n,0,0,0], add=(a,b)=>a.map((v,i)=>v+b[i]), neg=a=>a.map(v=>-v),
mul=(a,b)=>[a[0]*b[0],a[0]*b[1]+a[1]*b[0],a[0]*b[2]+a[2]*b[0],a[0]*b[3]+a[1]*b[2]+a[2]*b[1]+a[3]*b[0]];
const inv=a=>[1/a[0],-a[1]/a[0]**2,-a[2]/a[0]**2,2*a[1]*a[2]/a[0]**3-a[3]/a[0]**2];
function moment(chords,u,v,deriv){
 const n=chords.length,A=Array.from({length:n},(_,i)=>Array.from({length:2*n},(_,j)=>aux(+(j===i+n))));
 const ts=[];
 for(const {f,u:mu,v:mv} of faces){
  const L=f.map(([k,s])=>[chords.indexOf(k),s]).filter(([i])=>i>=0), t=[1+u*mu+v*mv,deriv?mu:0,deriv?mv:0,0];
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
let min=[Infinity],max=[-Infinity]; const f=0.0003;
for(let t=0;t<128;t++){
 let seed=t+12345, w=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 const U=new Map(all.map(p=>[pkey(p),pkey(p)])), root=k=>U.get(k)===k?k:root(U.get(k));
 const c=[];
 for(const {z:[p,a]} of edges.map(z=>({z,w:w()})).sort((x,y)=>x.w-y.w)){
  const x=root(pkey(p)), y=root(pkey(plus(p,a)));if(x===y)c.push(edge(p,a));else U.set(x,y);
 }
 if(c.length!==9)throw Error("wrong tree");
 const z=moment(c,0,0,true), d=(moment(c,f,f,false)[0]-moment(c,-f,f,false)[0]-moment(c,f,-f,false)[0]+moment(c,-f,-f,false)[0])/(4*f*f);
 if(Math.abs(z[3]-d)>5e-6)throw Error([t,z,d]);
 if(z[3]<min[0])min=[z[3],t,z[0],c];
 if(z[3]>max[0])max=[z[3],t,z[0],c];
}
console.log({min,max});
