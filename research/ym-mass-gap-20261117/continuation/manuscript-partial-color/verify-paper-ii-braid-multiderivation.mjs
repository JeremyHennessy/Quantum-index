// Exact polynomial, direct rank, and independent residue-permutation tests.
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const ok=(b,m)=>{if(!b)throw Error(m)};
const zero=()=>new Map(),code=e=>e.join(","),key=c=>c.split(",").map(Number);
const mono=(e,v=1n)=>v?new Map([[code(e),v]]):zero();
const one=mono([0,0,0]),v=[0,1,2].map(i=>mono([0,1,2].map(j=>+(i===j))));
const add=(...args)=>{const r=zero();for(const p of args)for(const [k,c] of p){const x=(r.get(k)||0n)+c;if(x)r.set(k,x);else r.delete(k);}return r;};
const scale=(p,s)=>add(new Map([...p].map(([k,c])=>[k,c*BigInt(s)])));
const mul=(...ps)=>ps.reduce((a,b)=>add(...[...a].flatMap(([i,x])=>[...b].map(([j,y])=>mono(key(i).map((k,l)=>k+key(j)[l]),x*y)))),one);
const sm=(a,b)=>add(a,scale(b,-1));
const sq=a=>mul(a,a);
const eq=(a,b)=>sm(a,b).size===0;
const pow=(a,n)=>mul(...Array.from({length:n},()=>a));
const choose=(n,k)=>{if(k<0||k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n+1-j)/BigInt(j);return x;};
const [x,y,z]=v;
const e1=add(x,y,z),e2=add(mul(x,y),mul(x,z),mul(y,z)),e3=mul(x,y,z);
const A1=sm(mul(e1,e2),scale(e3,9)), B1=add(scale(e2,6),scale(sq(e1),-2));
const A2=add(scale(mul(sq(e1),e2),3),scale(sq(e2),-8),scale(mul(e1,e3),-3));
const B2=add(scale(pow(e1,3),-6),scale(mul(e1,e2),22),scale(e3,-36));
const D=mul(sm(x,y),sm(x,z),sm(y,z));
ok(eq(sm(mul(A1,B2),mul(A2,B1)),scale(sq(D),-12)),"full determinant polynomial");
const ij=[[0,1],[0,2],[1,2]];
function subst(p,i,j,lowOnly){
 const a=[];
 for(const [k,c] of p){
  const ex=key(k);
  for(let h=0;h<=Math.min(ex[i],lowOnly?1:ex[i]);h++){
   const q=ex.slice();q[j]+=q[i]-h;q[i]=h;
   a.push(mono(q,c*choose(ex[i],h)));
  }
 }
 return add(...a);
}
function coll(A,B){return ij.map(([i,j])=>subst(add(scale(A,2),mul(add(v[i],v[j]),B)),i,j,true));}
for(const [a,b] of [[A1,B1],[A2,B2]])ok(coll(a,b).every(x=>!x.size),"contact of generators");
const lines=[0,1,2].map(i=>{const p=mul(D,sm(v[(i+1)%3],v[(i+2)%3]));return [scale(mul(v[i],p),-1),p];});
ok(add(...lines.map(p=>p[0])).size===0&&add(...lines.map(p=>p[1])).size===0,"three-line relation");
for(const [a,b] of lines){ok(coll(a,b).every(x=>!x.size),"higher-mode contact");ok([...a,...b].every(([k])=>Math.max(...key(k))<=3),"higher-mode cap");}

function mons(d,cap=3){
 const ex=[];for(let a=0;a<=cap;a++)for(let b=0;b<=cap;b++){const c=d-a-b;if(c>=0&&c<=cap)ex.push([a,b,c]);}
 return ex;
}
const sym=(p,perm)=>new Map([...p].map(([c,b])=>[code(perm.map(i=>key(c)[i])),b]));
function rank(cols){
 const a=new Map();
 for(const [j,col] of cols.entries())for(const [k,c] of col){
  if(!a.has(k))a.set(k,Array(cols.length).fill(0n));
  a.get(k)[j]=c;
 }
 const M=[...a.values()];let n=0;
 for(let j=0;j<cols.length;j++){
  const i=M.findIndex((r,k)=>k>=n&&r[j]!==0n);if(i<0)continue;
  [M[n],M[i]]=[M[i],M[n]];
  const ap=M[n][j];
  for(let m=n+1;m<M.length;m++){
   const b=M[m][j];if(!b)continue;
   const g=gcd(ap,b);
   for(let k=j;k<cols.length;k++)M[m][k]=M[m][k]*(ap/g)-M[n][k]*(b/g);
   const d=M[m].reduce(gcd,0n);if(d>1n)for(let k=j;k<cols.length;k++)M[m][k]/=d;
  }
  n++;
 }
 return n;
}
const tagged=ps=>new Map(ps.flatMap((p,j)=>[...p].map(([k,x])=>[j+":"+k,x])));
function dim(d,perm=null,raised=-1){
 const ab=[...mons(d).map(e=>[mono(e),zero()]),...mons(d-1).map(e=>[zero(),mono(e)])];
 const r=rank(ab.map(([a,b])=>{
  const ps=coll(a,b);
  if(perm) ps.push(sm(sym(a,perm),a),sm(sym(b,perm),b));
  if(raised>=0) ps.push(add(a,mul(v[raised],b)));
  return tagged(ps);
 }));
 return ab.length-r;
}
const ordinary=[], expected=[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[4,2,1],[6,2,0]];
for(let d=0;d<=5;d++){
 const a=dim(d),b=dim(d,[1,0,2]),c=dim(d,[1,2,0]);
 const tr=[a,2*b-a,(3*c-a)/2];
 ok(tr.every((x,j)=>x===expected[d][j]),"capped permutation trace "+d+" "+tr);
 for(let i=0;i<3;i++)ok(dim(d,null,i)===(d===5?1:0),"specified higher line "+d+" "+i);
 ordinary.push(tr);
}

// Actual finite-field evaluation of residue coefficients before symmetry reduction.
const prime=65521n;
const fd=x=>((x%prime)+prime)%prime;
function pp(a,n){let b=1n;a=fd(a);for(n=BigInt(n);n;n>>=1n){if(n&1n)b=fd(b*a);a=fd(a*a);}return b;}
function inv(a){ok(fd(a)!==0n,"pole in fixture");return pp(a,prime-2n);}
const evalu=(p,t)=>fd([...p].reduce((s,[k,c])=>s+c*key(k).reduce((a,n,i)=>fd(a*pp(t[i],n)),1n),0n));
const orders=[[0,1,2],[1,0,2],[2,0,1],[0,2,1],[1,2,0],[2,1,0]];
const sig=p=>(+(p[0]>p[1])+ +(p[0]>p[2])+ +(p[1]>p[2]))%2?-1n:1n;
function del(t){return fd((t[0]-t[1])*(t[0]-t[2])*(t[1]-t[2]));}
function coeff(s,q,k){return (k%2?-1n:1n)*choose(s+k-1,k);}
function residue(q,t,A,B,i,k){
 const u=q+1,n=3*q,m=2*q,j=(i+1)%3,l=(i+2)%3;
 const aj=inv(t[i]-t[j]),al=inv(t[i]-t[l]);
 // Same residue, sampled in L_i^n, L_i^(n-1)Z0, ..., L_i^m Z0^q basis:
 // the selected h=k numerator factor contributes only to basis index k.
 // To extract that coefficient at residue order q, combine h=k (value)
 // and h=k+1 (linear derivative), with the exact denominator convolution.
 function den(r){ if(r<0)return 0n;let b=0n;
   for(let e=0;e<=r;e++)b+=coeff(u,e)*coeff(u,r-e)*pp(aj,u+e)*pp(al,u+r-e);
   return fd(b);
 }
 const C=(k%2?-1n:1n)*choose(n,k);
 return fd(pp(del(t),m-1)*C*((A+B*t[i])*den(q-k)+B*den(q-k-1)));
}
let permutation=0,raised=0;
for(let q=1;q<=7;q++)for(let seed=1;seed<=8;seed++){
 const t=[BigInt(seed),BigInt(seed+3),BigInt(31-seed)];
 const A=evalu(A1,t),B=evalu(B1,t);
 for(const p of orders){
  const tp=p.map(i=>t[i]),Ap=evalu(A1,tp),Bp=evalu(B1,tp);
  for(let i=0;i<3;i++)for(let k=0;k<=q;k++){
   ok(residue(q,tp,Ap,Bp,i,k)===fd(sig(p)*residue(q,t,A,B,p[i],k)),"physical alternating residue sign");
   permutation++;
  }
 }
 for(let j=0;j<3;j++){
  const a=evalu(lines[j][0],t),b=evalu(lines[j][1],t);
  for(let i=0;i<3;i++){
   ok((residue(q,t,a,b,i,q)===0n)===(i===j),"exact prescribed higher partner");
   if(i===j)ok(residue(q,t,a,b,i,q-1)!==0n,"only one extra order");
   raised++;
  }
 }
}
console.log(JSON.stringify({ordinary,permutation,raised,determinant:true,rankSystems:36}));
