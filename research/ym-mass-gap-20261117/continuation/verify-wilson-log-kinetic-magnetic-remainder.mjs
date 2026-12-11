// Finite-matrix controls for a nonperturbative Wilson logarithmic source comparator.
// Node: node verify-wilson-log-kinetic-magnetic-remainder.mjs
const mat=(n,m,f)=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>f(i,j)));
const eye=n=>mat(n,n,(i,j)=>+(i===j));
const tr=a=>mat(a[0].length,a.length,(i,j)=>a[j][i]);
const add=(a,b,v=1)=>mat(a.length,a[0].length,(i,j)=>a[i][j]+v*b[i][j]);
const mul=(a,b)=>mat(a.length,b[0].length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0));
const sc=(a,v)=>a.map(r=>r.map(x=>x*v));
const diag=v=>mat(v.length,v.length,(i,j)=>i===j?v[i]:0);
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
const col=(u,i)=>u.map(r=>r[i]);
function eq(x,y,t,msg){
 if(!Number.isFinite(x)||!Number.isFinite(y)||Math.abs(x-y)>t*(1+Math.abs(x)+Math.abs(y))) throw Error(msg+': '+x+', '+y);
}
function eig(a){
 const n=a.length;let b=a.map(r=>r.slice()),u=eye(n);
 for(let h=0;h<1000;h++){
   let i=0,j=0,max=0;
   for(let r=0;r<n;r++)for(let q=r+1;q<n;q++)if(Math.abs(b[r][q])>max){max=Math.abs(b[r][q]);i=r;j=q}
   if(max<1e-14)break;
   const t=.5*Math.atan2(2*b[i][j],b[i][i]-b[j][j]),c=Math.cos(t),s=Math.sin(t),R=eye(n);
   R[i][i]=R[j][j]=c;R[j][i]=s;R[i][j]=-s;
   b=mul(tr(R),mul(b,R));u=mul(u,R);
 }
 const idx=b.map((r,i)=>i).sort((x,y)=>b[y][y]-b[x][x]);
 return {v:idx.map(i=>b[i][i]),u:u.map(r=>idx.map(i=>r[i]))};
}

function f(x){return Math.abs(x)<1e-5?1-x*x/24+7*x**4/5760:x/(2*Math.sinh(x/2))}
function fun(a,g){const {v,u}=eig(a);return mul(u,mul(diag(v.map(g)),tr(u)))}
function trace(a){return a.reduce((s,r,i)=>s+r[i],0)}
function max(a){return Math.max(...eig(a).v)}
function min(a){return Math.min(...eig(a).v)}
function weight(a,z){return mat(a.length,a[0].length,(i,j)=>a[i][j]*z(i,j))}
function hs(a){return Math.sqrt(a.reduce((s,r)=>s+r.reduce((p,x)=>p+x*x,0),0))}
function require(ok,m){if(!ok)throw Error(m)}
let form=0,negative=0,asym=0,linear=0,rare=0;
for(let seed=0;seed<60;seed++){
 const n=4,scale=seed%2?.12:1.3,B=mat(n,n,(i,j)=>scale*Math.sin((i+j+1)*(seed+1.41))+.02*+(i===j)),
 W=seed%3===0?add(B,eye(n),-max(B)-.05):B;
 const l=Array.from({length:n},(_,i)=>-(seed%9+2)*i/5-.02*i*i);
 const t=l.map(Math.exp), A=diag(t), Ah=diag(t.map(Math.sqrt));
 const phi=X=>weight(X,(i,j)=>f(l[i]-l[j])),
      X=mul(Ah,mul(fun(W,w=>Math.exp(-w)),Ah)), LX=fun(X,x=>Math.log(x));
 const JJ=add(add(LX,diag(l),-1),phi(W)),M=Math.max(0,max(W));
 const p=w=>{const d=Math.expm1(-w),x=Math.exp(M)*d*d;return d>=0?Math.min(x,d):x};
 const P=fun(W,p),F=phi(P);
 require(min(add(F,JJ,-1))>=-1e-9,'upper log remainder form');
 require(min(add(sc(F,2),JJ))>=-1e-9,'lower log remainder form');
 form++;if(M<1e-14)negative++;
 const K=mul(fun(W,w=>Math.exp(-w/2)),mul(A,fun(W,w=>Math.exp(-w/2))));
 const R=mul(fun(W,w=>Math.exp(w/2)),fun(K,Math.sqrt)), U=mul(diag(t.map(x=>1/Math.sqrt(x))),R);
 const rotation=mul(U,mul(fun(K,Math.log),tr(U)));
 eq(hs(add(rotation,LX,-1)),0,3e-8,'exact log sandwich in polar chart');
 const lft=.5+(seed%4),rt=5-lft,N=2*(lft+rt),q1=N/lft,q2=N/rt;
 const Z=t.reduce((s,v)=>s+v**N,0);
 const thermal=r=>trace(mul(fun(P,x=>Math.max(0,x)**(r/2)),diag(t.map(x=>x**N))))/Z;
 const hserr=hs(weight(JJ,(i,j)=>t[i]**lft*t[j]**rt))/Math.sqrt(Z);
 require(hserr<=2*thermal(q1)**(1/q1)*thermal(q2)**(1/q2)+1e-9,'asymmetric original-period thermal allowance');
 asym++;
}
for(const xi of [.035,.06,.11,.21,.4,.63]) {
 const t=[1,Math.exp(-xi)],l=t.map(Math.log),sqrt=diag(t.map(Math.sqrt)),sgn=2e-5,W=[[0,1],[1,0]];
 const vals=[sgn,-sgn].map(s=>{
  const X=mul(sqrt,mul(fun(W,w=>Math.exp(-s*w)),sqrt));
  return fun(X,Math.log)[0][1]+s*Math.cosh(xi/2);
 });
 eq((vals[0]-vals[1])/(2*sgn),Math.cosh(xi/2)-f(xi),3e-8,'quadratic linear comparison, exact log');
 require((Math.cosh(xi/2)-f(xi))/xi**2>.15,'quadratic order is genuine');
 linear++;
}
for(const depth of [10,20,40,80,160,320]){
 const d=Math.expm1(depth),P=Math.min(d*d,d);
 const q=4,logWeight=-3*depth;
 // The whole oscillation grows, while the exact test moment goes to zero.
 require(Math.exp(Math.log(P)*q/2+logWeight)<=Math.exp(-depth)*1.00000001,'rare thermal branch paid without a global oscillation square');
 rare++;
}
console.log(JSON.stringify({form,negative,asym,linear,rare}));
