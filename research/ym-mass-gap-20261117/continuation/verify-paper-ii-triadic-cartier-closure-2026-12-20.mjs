// Degree-54 Cartiers: exact low-to-high ternary state transition modulo 81.
import fs from "node:fs";
const I=new Map([[0,1]]),B=128,B2=B**2,B3=B**3, p=[1,B,B2,B3],R=81;
const enc=a=>a.reduce((s,x,i)=>s+x*p[i],0), dec=x=>p.map(d=>Math.floor(x/d)%B);
const inv=(i,j)=>new Map([[p[i],1],[p[j],-1]]);
function add(P,k,v,m=R){const a=((P.get(k)||0)+v)%m;if(a)P.set(k,a<0?a+m:a);else P.delete(k);}
function mul(A,B,m=R){
 const r=new Map();for(const [x,a] of A)for(const [y,b] of B)add(r,x+y,a*b,m);return r;
}
function mulZ(A,B){const r=new Map();for(const [x,a] of A)for(const [y,b] of B){const k=x+y,v=(r.get(k)||0)+a*b;if(v)r.set(k,v);else r.delete(k)}return r;}
function pow(A,n,m=R){let r=I;for(let i=0;i<n;i++)r=mul(r,A,m);return r;}
function powZ(A,n){let r=I;for(let i=0;i<n;i++)r=mulZ(r,A);return r;}
const A=mulZ(inv(0,1),inv(2,3)), D=mulZ(inv(0,2),inv(1,3));
const trip=x=>x*3;
const res=(a)=>a.reduce((s,x)=>3*s+x%3,0);
const reg=new Map(), coords=new Map();
function cx(k){let c=coords.get(k);if(c)return c;const a=dec(k);c=[res(a),enc(a.map(z=>Math.floor(z/3))),enc(a.map(z=>Number(z%3!==0)))];coords.set(k,c);return c;}
function tr(a,b){
 const F=mulZ(powZ(A,a),powZ(D,b)),Fp=new Map([...F].map(([k,v])=>[trip(k),v]));
 const G=powZ(F,3);
 for(const [k,v] of Fp){const w=(G.get(k)||0)-v;if(w)G.set(k,w);else G.delete(k);}
 for(const [k,v] of G){if(v%3)throw Error("Frobenius"); G.set(k,v/3);}
 const H=mul(pow(Fp,8,3),G,3),parts=Array.from({length:81},()=>[]);
 for(const [k,v] of H){const [r,d]=cx(k);parts[r].push([d,v]);}
 const major=pow(F,9);
 const map=new Map();
 return {a,b,apply(P){
  const low=new Map(),out=new Map();
  for(const [k,w] of P){
   const [r,f,u]=cx(k);
   if(r===0)low.set(f,w);
   const v=w%3;if(!v)continue;
   let rr=0,s=r;for(let d=1;d<81;d*=3){const x=s%3;s=(s-x)/3;rr+=x?((3-x)*d):0;}
   const kk=f+u;
   for(const [g,y] of parts[rr])add(out,kk+g,27*v*y);
  }
  for(const [k,v] of mul(low,major))add(out,k,v);
  return out;
 },sizes:[major.size,H.size]};
}
const T=[[0,2],[1,1],[2,0]].map(x=>tr(...x));
const roots=[];
for(let j=1;j<=26;j++)roots.push(mul(pow(A,27-j),pow(D,j)));
for(const [a,b] of [[1,2],[2,1]])roots.push(tr(a,b).apply(I));

const q=[...roots],pivot=new Map(),counts=[0,0,0,0],unitInv=new Uint8Array(R);
for(let i=1;i<R;i++)if(i%3)for(let j=1;j<R;j++)if(i*j%R===1){unitInv[i]=j;break;}
const val=a=>a%3?0:a%9?1:a%27?2:3;
function scale(S,x){const P=new Map;for(const [k,c] of S)add(P,k,c*x);return P;}
function sub(S,P,a){for(const [k,v] of P)add(S,k,-a*v);}
let inserts=0;
for(let h=0;h<q.length;h++){
 const P=q[h];q[h]=null;
 while(P.size){
  let k=Infinity;for(const j of P.keys())if(j<k)k=j;
  const t=P.get(k),v=val(t),a=3**v;const row=pivot.get(k);
  if(row&&v>=row.v){sub(P,row.P,t/(3**row.v));continue;}
  const G=scale(P,unitInv[t/a]);if(G.get(k)!==a)throw Error("normalize");
  if(row){const old=new Map(row.P);sub(old,G,3**(row.v-v));q.push(old);counts[row.v]--;}
  pivot.set(k,{v,P:G});inserts++;counts[v]++;
  if(v)q.push(scale(G,R/a));
  for(const tr of T)q.push(tr.apply(G));
  break;
 }
 if(h%100===0)console.log(JSON.stringify({h,n:q.length,pivots:pivot.size,counts,inserts}));
}
console.log(JSON.stringify({closed:true,n:q.length,pivots:pivot.size,counts,inserts,root:roots.length}));
function verify(P){const V=new Map(P);while(V.size){let k=Infinity;for(const i of V.keys())if(i<k)k=i;const r=pivot.get(k);if(!r||V.get(k)%3**r.v)return false;sub(V,r.P,V.get(k)/3**r.v);}return true;}
for(const P of roots)if(!verify(P))throw Error("root");
for(const {v,P} of pivot.values()){
 if(!verify(scale(P,R/(3**v))))throw Error("torsion");
 for(const T0 of T)if(!verify(T0.apply(P)))throw Error("closure");
}
if(process.argv.includes("--crosscheck")){
 let checks=0, scored=0;
 for(const {a,b,apply} of [...T,tr(1,2),tr(2,1)]){
   const f=mul(pow(A,27*a),pow(D,27*b));
   const buckets=Array.from({length:81},()=>[]);
   for(const [k,v] of f)buckets[cx(k)[0]].push([k,v]);
   const tests=a+b===3?[I]:[roots[0],roots[12],roots[25],...Array.from(pivot.values()).filter((_,i)=>i%29===0).map(z=>z.P)];
   for(const S of tests){
     const expected=new Map();for(const [k,c] of S){
      const target=res(dec(k).map(x=>(3-x%3)%3));
      for(const [u,v] of buckets[target]){
       const t=dec(k+u);if(t.some(x=>x%3))throw Error("direct residue bucket");
       add(expected,enc(t.map(x=>x/3)),c*v);checks++;
      }
     }
     const got=apply(S);if(expected.size!==got.size||[...expected].some(([k,v])=>got.get(k)!==v))throw Error("independent direct Cartiers");
     scored++;
   }
 }
 console.log(JSON.stringify({directTransitionVectors:scored,productTerms:checks}));
}
if(process.argv[2]&&process.argv[2]!=="--crosscheck")fs.writeFileSync(process.argv[2],JSON.stringify([...pivot.values()].map(x=>[...x.P])));
