// Exact rational obstruction and finite-matrix checks of guarded interpolation.
let exact=0,numeric=0;
function ck(x,m,mode="exact"){if(mode==="exact")exact++;else numeric++;if(!x)throw Error(m)}
const h=10000n,t=17500n,e=1n;
const add=(a,b)=>a.map((r,i)=>r.map((x,j)=>x+b[i][j]));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0n);
const mb=(a,b)=>a.map((r,i)=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0n)));
const cb=a=>tr(mb(mb(a,a),a));
const C=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>[1,4].includes((i-j+5)%5)?h:0n));
const D=C.map((r,i)=>r.map((_,j)=>i===j?t:0n));
const P=C.map(r=>r.map(()=>e));
const U=add(D,C), S=add(D,C.map(r=>r.map(x=>-x))), A=add(U,P);
ck(t*2n>h,"positive t");
ck((2n*t-h)**2n>5n*h*h&&2n*t>h,"t > golden ratio; A is positive definite");
ck(t<2n*h,"K has a negative constant mode");
ck(t*2n>3n*h,"the other K eigenvalues are positive");
ck(cb(C)===0n,"no three-edge walk in C5");
ck(cb(U)===cb(S),"equal signed cube trace before perturbation");
for(let i=0;i<5;i++)for(let j=0;j<5;j++){
 ck(A[i][j]>0n,"positive majorant kernel");
 ck(A[i][j]>=(S[i][j]<0n?-S[i][j]:S[i][j]),"pointwise domination");
}
const gap=cb(S)+2n*(2n*h-t)**3n-cb(A);
ck(gap===10153437375n&&gap>0n,"exact trace norm gap (common denominator 10^12)");
let guards=0,unguarded=0;
for(let N=6;N<=160;N+=2)for(let l=1;l<=N/2;l++)for(let d=1;d<=l;d++){
 const q=2*Math.ceil(N/(2*l));
 ck((N% (2*l)===0)||(q*l>N&& (q-2)*l<N),"exact surrounding even orders");
 if(q*d>N){++unguarded;continue}
 ++guards;
 ck(N-q*d>=0,"integer filled arc on original period");
 if(N%(2*l)!==0)ck(l>d,"fractional target needs genuine blank time");
}
const mul=(a,b)=>a.map(r=>r.map((_,j)=>r.reduce((v,x,k)=>v+x*b[k][j],0)));
const T=a=>a[0].map((_,j)=>a.map(r=>r[j]));
function jacobi(a){
 a=a.map(r=>r.slice());const n=a.length;
 for(let it=0;it<160;it++){
  let i=0,j=1;
  for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(Math.abs(a[x][y])>Math.abs(a[i][j])){i=x;j=y;}
  const b=a[i][j];if(Math.abs(b)<1e-14)break;
  const v=Math.atan2(2*b,a[j][j]-a[i][i])/2,c=Math.cos(v),s=Math.sin(v),x=a[i][i],y=a[j][j];
  for(let k=0;k<n;k++)if(k!==i&&k!==j){const h=a[k][i],l=a[k][j];a[k][i]=a[i][k]=c*h-s*l;a[k][j]=a[j][k]=s*h+c*l;}
  a[i][i]=c*c*x+s*s*y-2*c*s*b;a[j][j]=s*s*x+c*c*y+2*c*s*b;a[i][j]=a[j][i]=0;
 }
 return a.map((r,i)=>r[i]);
}
const n=4, r=.84;
const pow=t=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(1-r**t)/n+(i===j?r**t:0)));
const norm=(X,p)=>jacobi(mul(T(X),X)).reduce((v,x)=>v+Math.max(0,x)**(p/2),0)**(1/p);
const hp=(X,s,t,p)=>norm(mul(mul(pow(s),X),pow(t)),p);
let seed=89;const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32);
for(let i=0;i<480;i++){
 const N=26+2*(i%17), l=2+(i*13)%(N/2-1), p=N/l, pn=2*Math.floor(p/2), px=2*Math.ceil(p/2);
 const d=1+i%Math.floor(N/px), Z=1+(n-1)*r**N, u=(i%29)/28;
 const X=pow(d).map(row=>row.map(x=>x*(2*rng()-1)));
 const G=l-d;
 for(const q of [pn,px]){const h=N/q-d;ck(hp(X,h*u,h*(1-u),q)<=Z**(1/q)+2e-10,"reflected original-period endpoint","numeric");}
 const z=hp(X,G*u,G*(1-u),p);
 ck(z<=Z**(1/p)+2e-10,"original-period non-even comparison","numeric");
 if(px!==pn){const a=(1/pn-1/p)/(1/pn-1/px);const h=N/pn-d,j=N/px-d;ck(z<=hp(X,u*h,(1-u)*h,pn)**(1-a)*hp(X,u*j,(1-u)*j,px)**a+3e-10,"weighted interpolation","numeric");}
}
console.log(JSON.stringify({exact,numeric,guards,unguarded,trace_cube_gap:gap.toString()+"/1000000000000"}));
