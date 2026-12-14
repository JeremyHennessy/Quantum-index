// Exact finite checks of the third/fourth signed-source coefficients, and
// an independent geometric enumeration of fundamental eight-link resonances.
// Node >=18, zero dependencies. This is not a finite truncation of the Wilson law.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d]}
const sum=(x,y)=>q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const neg=x=>[-x[0],x[1]],mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]);
const ck=(a,msg)=>{if(!a)throw Error(msg)};
const blank=n=>Array.from({length:n},()=>Array.from({length:n},()=>q(0)));
const map=(a,f)=>a.map((r,i)=>r.map((v,j)=>f(v,i,j)));
const madd=(a,b)=>map(a,(v,i,j)=>sum(v,b[i][j]));
const msub=(a,b)=>map(a,(v,i,j)=>sum(v,neg(b[i][j])));
const scalar=(a,z)=>map(a,x=>mul(x,z));
const mm=(a,b)=>map(a,(_,i,j)=>a[i].reduce((s,x,k)=>sum(s,mul(x,b[k][j])),q(0)));
const ab=(a,b)=>msub(mm(a,b),mm(b,a));
const nullp=a=>a.every(row=>row.every(x=>x[0]===0n));
const diag=(a,e)=>map(a,(v,i,j)=>e[i]===e[j]?v:q(0));
const inv=(a,e)=>map(a,(v,i,j)=>e[i]===e[j]?q(0):mul(v,q(1,e[i]-e[j])));
const make=(n,R)=>Array.from({length:R+1},()=>blank(n));
function pcomm(x,y,R){
 const z=make(x[0].length,R);
 for(let i=0;i<=R;i++)for(let j=0;j<=R-i;j++)if(!nullp(x[i])&&!nullp(y[j]))z[i+j]=madd(z[i+j],ab(x[i],y[j]));
 return z;
}
function pull(x,A,R){
 let z=x.slice(),w=x,fact=1n;
 for(let k=1;k<=R;k++){w=pcomm(w,A,R);fact*=BigInt(k);for(let i=0;i<=R;i++)z[i]=madd(z[i],scalar(w[i],q(1,fact)));}
 return z;
}
function form(e,V,R){
 const n=e.length,K=blank(n),A=make(n,R),H=make(n,R),kin=make(n,R);
 for(let i=0;i<n;i++)K[i][i]=q(e[i]);H[0]=K;H[1]=V;kin[0]=K;
 for(let t=1;t<=R;t++){
  const C=pull(H,A,t)[t]; A[t]=scalar(inv(C,e),q(-1));
 }
 const hd=pull(H,A,R),kd=pull(kin,A,R);
 for(let t=1;t<=R;t++){
  ck(nullp(msub(hd[t],diag(hd[t],e))),"nonzero grade survived");
  ck(nullp(madd(A[t],map(A[t],(_,i,j)=>A[t][j][i]))),"non-skew generator");
 }
 ck(nullp(diag(madd(kd[2],hd[2]),e)),"quadratic source cancellation failed");
 return {hd,kd,A};
}

let normal=0,residuals=0;
for(let seed=0;seed<12;seed++)for(const R of [2,3,4,5]){
 const e=[0,0,2,3,3],n=e.length,W=map(blank(n),(_,i,j)=>q(((i+j+seed+2)*(i+j+2)+i*j)%9-4));
 const K=make(n,R+1),H=make(n,R+1);for(let i=0;i<n;i++)K[0][i][i]=H[0][i][i]=q(e[i]);
 H[1]=W;const {A}=form(e,W,R);
 const Q=pull(K.slice(0,R+1),A.map(a=>scalar(a,q(-1))),R),L=inv(W,e),C=pcomm(H,[...Q,blank(n)],R+1);
 ck(nullp(msub(Q[1],msub(W,diag(W,e)))),"first dressed kinetic term");
 for(const r of C.slice(0,R+1)){ck(nullp(r),"non-conserved lower coefficient");normal+=n*n;}
 ck(nullp(msub(C[R+1],ab(W,Q[R]))),"highest exact residual");
 if(!nullp(C[R+1]))residuals++;
 // Check the operator identity for all degrees using polynomial coefficients:
 // K=Q - lambda[H,L] + lambda²([W,L]-sum lambda^(r-2)Qr).
 const M=make(n,R+1);M[0]=L;
 const HL=pcomm(H,M,R+1);
 for(let r=0;r<=R+1;r++){
  let b=r<=R?Q[r]:blank(n);
  if(r>=1)b=msub(b,HL[r-1]);
  if(r===2)b=madd(b,ab(W,L));
  if(r>=2&&r<=R)b=msub(b,Q[r]);
  ck(nullp(msub(b,K[r])),"exact undivided source identity");normal+=n*n;
 }
}
ck(residuals>0,"only trivial virtually conserved controls");
// Free compact SU(2) exact occupation coefficients, with a shared-vertex Gauss check.
function fusionMultiplicity(list){
 let X=new Map([[0,1]]);
 for(const j of list){const Y=new Map;for(const [i,c] of X)for(let k=Math.abs(i-j);k<=i+j;k+=2)Y.set(k,(Y.get(k)||0)+c);X=Y;}
 return X.get(0)||0;
}
const energy=j=>4*j*(j+2), H=new Map, Hsep=new Map;
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const m=fusionMultiplicity([i,i,j,j]);H.set(energy(i)+energy(j),(H.get(energy(i)+energy(j))||0)+m);
 Hsep.set(energy(i)+energy(j),(Hsep.get(energy(i)+energy(j))||0)+1);
}
ck(H.get(24)===2&&Hsep.get(24)===1,"vertex-only gauge coupling must not be factored");
// Finite Z2 Gauss-projected noncommuting fixed-time tests. Both routes are
// exact dyadic arithmetic, not an approximation to the compact SU(2) heat trace.
const rows=[[0,0],[1,0],[3,1],[2,1]],V=new Map,E=new Map,ev=[];
const vi=(x,y)=>{const k=x+","+y;if(!V.has(k))V.set(k,V.size);return V.get(k);};
const ei=(a,b)=>{const k=[a,b].sort((a,b)=>a-b).join(":");if(!E.has(k)){E.set(k,E.size);ev.push([a,b]);}return E.get(k);};
const faces=rows.map(([x,y])=>{
 const a=vi(x,y),b=vi(x+1,y),c=vi(x+1,y+1),d=vi(x,y+1);
 return [ei(a,b),ei(b,c),ei(c,d),ei(d,a)];
});
const bit=(xs)=>xs.reduce((v,i)=>v|(1<<i),0),pop=(m)=>{let c=0;while(m){m&=m-1;c++;}return c;};
const vertexMask=(m)=>{let v=0;for(let i=0;i<ev.length;i++)if(m>>i&1)v|=bit(ev[i]);return v;};
const gauss=(m)=>{let s=0;for(let i=0;i<ev.length;i++)if(m>>i&1)s^=bit(ev[i]);return s===0;};
const fm=faces.map(bit),P=fm.map(mask=>({mask,flip:mask,diag:0})),D=faces.map(a=>({mask:1<<a[0],flip:0,diag:1<<a[0]}));
const all=(1<<E.size)-1, beta=7;
function trace(mask,fixed,word,gaps){
 const busy=word.reduce((s,w)=>s|w.mask,0),unhit=mask&~busy,live=mask&busy;
 let total=0n;
 for(let i=live;;i=(i-1)&live){
  const m=fixed===null?i:(fixed&unhit)|i;
  // Unhit bits are independently summed in the full route.
  for(let j=fixed===null?unhit:0;;j=(j-1)&unhit){
   const s=m|j;
   if(gauss(s)){
    let a=s, ex=gaps[0]*pop(a), sign=1n;
    for(let k=0;k<word.length;k++){
     const z=word[k];
     if(pop(a&z.diag)%2===1)sign=-sign;
     a^=z.flip;ex+=gaps[k+1]*pop(a);
    }
    if(a===s)total+=sign*(1n<<BigInt(beta*pop(mask)-ex));
   }
   if(j===0)break;
  }
  if(i===0)break;
 }
 return total;
}
function component(ops,thermal){
 const atoms=[...ops.map(w=>w.mask)];for(let i=0;i<E.size;i++)if(thermal>>i&1)atoms.push(1<<i);
 const gs=[];
 for(const m of atoms){
   let a=m;
   for(let j=gs.length-1;j>=0;j--)if(vertexMask(a)&vertexMask(gs[j])){a|=gs[j];gs.splice(j,1);}
   gs.push(a);
 }
 return gs;
}
function split(word,gaps){
 const inactive=all&~word.reduce((s,x)=>s|x.mask,0);let out=0n;
 for(let a=inactive;;a=(a-1)&inactive){
   let prod=1n,m=0;
   for(const c of component(word,a)){
    m|=c;prod*=trace(c,a,word.map(w=>w.mask&c?w:{mask:0,flip:0,diag:0}),gaps);
   }
   out+=prod*(1n<<BigInt(beta*(E.size-pop(m))));
   if(a===0)break;
 }
 return out;
}
let tests=0,nonzero=0;
for(const [a,b] of [[0,1],[0,2],[0,3],[1,3],[2,3]])for(const inter of [0,1])for(const marks of [0,1,2]){
 const word=inter?[P[a],P[b],P[a],P[b]]:[P[a],P[a],P[b],P[b]];
 if(marks===1)word.splice(1,0,D[a]);if(marks===2){word.splice(1,0,D[a]);word.splice(4,0,D[b]);}
 const gaps=Array.from({length:word.length+1},(_,i)=>i<beta?1:0);
 gaps[gaps.length-1]+=beta-gaps.reduce((a,b)=>a+b,0);
 const v=trace(all,null,word,gaps);
 ck(v===split(word,gaps),"Gauss projection polymer factorization including unhit heat flags");
 if(v!==0n)nonzero++;tests++;
}
ck(nonzero>0&&normal>0,"checker not exercised");
console.log({finiteNormalFormEntries:normal,nontrivialRemainders:residuals,compactVertexFactor:"2 versus 1",projectedTraceFactorizationCases:tests,nonzero});
