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
// Exact determinant construction above, numerical oscillator evaluation below.
const perms=[[0,1,2,1],[1,2,0,1],[2,0,1,1],[0,2,1,-1],[2,1,0,-1],[1,0,2,-1]];
const pow=Array.from({length:12},(_,i)=>8**i);
const getn=(l,i)=>Math.floor(l/pow[i])%8;
const put=(m,k,c)=>m.set(k,(m.get(k)||0)+c);
const S=new Map(),T=new Map();
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 put(S,2*pow[i]+2*pow[3+j],1/3);
 put(T,2*pow[i]+2*pow[3+j],-2/Math.sqrt(180));
 put(T,pow[i]+pow[j]+pow[3+i]+pow[3+j],3*(i===j?2:1)/Math.sqrt(180));
}
const ip=(a,b)=>[...a].reduce((s,[k,v])=>s+v*(b.get(k)||0),0);
assert.ok(Math.abs(ip(S,S)-1)<1e-14&&Math.abs(ip(T,T)-1)<1e-14&&Math.abs(ip(S,T))<1e-14);
function modes(lambda){
 const out=[];
 for(const s of [1,-1]){
  const d=s===1?3:5;
  const zH=(4+d*lambda+Math.hypot(4-d*lambda,2*Math.sqrt(lambda)))/2,zL=lambda*(4*d-1)/zH;
  const r=Math.sqrt(lambda)/(4-zL),q=1/Math.sqrt(2*(1+r*r));
  out.push({z:zL,e:[q*r,q,q*s,q*r*s],w:[1,lambda,lambda,1]});
  out.push({z:zH,e:[q,-q*r,-q*r*s,q*s],w:[1,lambda,lambda,1]});
 }
 return [out[0],out[2],out[1],out[3]];
}
function run(lam){
 const m=modes(lam), en=m.map(o=>2*Math.asinh(Math.sqrt(o.z)/2)), Ep=2*(en[0]+en[1]);
 const x=Array.from({length:4},(_,f)=>m.map(o=>o.e[f]*Math.sqrt(Math.sqrt(o.z/(o.z+4))/o.w[f])));
 const ex=k=>en.reduce((s,e,j)=>s+e*[0,1,2].reduce((u,c)=>u+getn(k,3*j+c),0),0);
 const B=(f)=>new Map([...f].map(([k,v])=>[k,v*Math.exp(-ex(k))]));
 const X=(f,j,c)=>{const g=new Map();for(const[k,v]of f)for(let m=0;m<4;m++){
  const i=3*m+c,coef=x[j][m]*v,n=getn(k,i);
  put(g,k+pow[i],coef*Math.sqrt(n+1));if(n)put(g,k-pow[i],coef*Math.sqrt(n));
 }return g;};
 const apply=(s,reverse=false)=>{
  const r=new Map();
  for(const [l,idx] of triples.entries())for(const [i,j,k,h] of perms){
   const items=idx.map((n,t)=>[(n+4*Number(reverse))%8,[i,j,k][t]]);
   let p=s;for(const [n,c] of items)if(n>=4)p=X(p,n-4,c);
   p=B(p);for(const [n,c] of items)if(n<4)p=X(p,n,c);
   for(const [n,v] of p)put(r,n,v*h*coeff[l]/209**3);
  }
  return r;
 };
 const s=apply(S),t=apply(T),sr=apply(S,true),tr=apply(T,true);
 for(const [a,b]of [[s,sr],[t,tr]])for(const [k,v] of a)assert.ok(Math.abs(v-(b.get(k)||0))<1e-8*Math.max(1,Math.abs(v)));
 const rows=new Set([...s.keys(),...t.keys()]);
 let ss=0,tt=0,st=0,kernelError=0,significant=0;
 for(const k of rows){
  const a=s.get(k)||0,b=t.get(k)||0;
  const den=Math.exp(-Ep)-Math.exp(-ex(k));
  if(den<.15){kernelError+=a*a+b*b;continue;}
  if(a*a+b*b>1e-24)significant++;
  ss+=a*a/den;tt+=b*b/den;st+=a*b/den;
 }
 assert.ok(kernelError<1e-15);
 assert.ok(ss*tt-st*st>=-1e-9*Math.max(1,ss*tt));
 return {lam,ss,tt,st,scaled:lam*st,scaledDiag:lam*(ss-tt),significant,kernelError};
}
function limit(){
 const a=Math.sqrt(11)/2,b=Math.sqrt(19)/2,qH=3-2*Math.sqrt(2),h=Math.sqrt(1/(2*Math.sqrt(2)));
 const cols=[[0,1,1,0].map(x=>x*Math.sqrt(a)/2),[0,1,-1,0].map(x=>x*Math.sqrt(b)/2),
             [1,-.25,-.25,1].map(x=>x*h),[1,-.25,.25,-1].map(x=>x*h)];
 const n=(k,m)=>[0,1,2].reduce((u,c)=>u+getn(k,3*m+c),0);
 function change(f,face,c,m){
   const g=new Map(),i=3*m+c;
   for(const [k,v]of f){const z=getn(k,i),u=v*cols[m][face];put(g,k+pow[i],u*Math.sqrt(z+1));if(z)put(g,k-pow[i],u*Math.sqrt(z));}
   return g;
 }
 function vec(state){
   const out=new Map();
   for(const [r,ids]of triples.entries())for(const [c1,c2,c3,sig]of perms)for(const h of [2,3])for(const hi of [0,1,2])for(const z1 of [0,1])for(const z2 of [0,1]){
    const m=[z1,z2];m.splice(hi,0,h);const c=[c1,c2,c3];
    let g=state;
    for(let i=0;i<3;i++)if(ids[i]>=4)g=change(g,ids[i]-4,c[i],m[i]);
    g=new Map([...g].map(([k,z])=>[k,-z*(a*n(k,0)+b*n(k,1))*qH**(n(k,2)+n(k,3))]));
    for(let i=0;i<3;i++)if(ids[i]<4)g=change(g,ids[i],c[i],m[i]);
    for(const [k,z] of g)put(out,k,z*sig*coeff[r]/209**3);
   }
   return out;
 }
 const s=vec(S),t=vec(T);
 return [ip(s,s),ip(s,t),ip(t,t)].map(x=>x/(1-qH));
}
const lim=limit(); console.log({limit:lim});
for(const l of [.02,.01,.005,.002,.001,.0005,.0002,.0001,.00005])console.log(run(l));
