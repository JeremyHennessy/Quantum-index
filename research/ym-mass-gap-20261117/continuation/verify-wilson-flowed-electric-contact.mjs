// Exact algebra, spherical ordering and a real SU(2) face Hessian control.
const A=(c,m)=>{if(!c)throw Error(m)};
const P=65521,M=x=>((x%P)+P)%P;
const im=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
const op=(X,Y,d=1)=>X.map((r,i)=>r.map((x,j)=>M(x+d*Y[i][j])));
const tm=(X,d)=>X.map(r=>r.map(x=>M(x*d)));
const mm=(X,Y)=>X.map(r=>r.map((_,j)=>M(r.reduce((s,x,k)=>s+x*Y[k][j],0))));
const co=(X,Y)=>op(mm(X,Y),mm(Y,X),-1);
const ac=(X,Y)=>op(mm(X,Y),mm(Y,X));
const equal=(X,Y)=>JSON.stringify(X)===JSON.stringify(Y);
const inv2=(P+1)/2;
let s=19627;const rand=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return (s>>>6)%113};
// Raw graph/Taylor check permits noncommuting D and V; phi is true multiplication in the chart.
let matrices=0;
for(let k=0;k<1024;k++){
 const U=im.map(r=>r.map(rand)),D=op(U,U.map((r,i)=>r.map((_,j)=>U[j][i]))),
       V=im.map((r,i)=>r.map((_,j)=>i===j?rand():0)),H=op(D,V);
 const F=im.map((r,i)=>r.map((_,j)=>i===j?rand():0));
 const L=co(F,H),C=co(F,co(H,F));
 const Q2=tm(op(mm(H,H),tm(D,(k+1)%P),-1),inv2);
 const clock=M((k+1)*inv2);
 const term2=co(F,co(F,Q2));
 const anti=tm(ac(C,H),inv2);
 const actual=op(op(term2,anti),tm(C,clock),-1);
 A(equal(actual,mm(L,L)),"compensated exact compact clock");matrices++;
}
const n=4,m=n-1;
function polyShift(input,i){
 const out=new Map();
 const add=(e,c)=>{const k=e.join(",");out.set(k,M((out.get(k)||0)+c))};
 for(const [key,c]of input){
  const e=key.split(",").map(Number),deg=e.reduce((x,y)=>x+y,0),v=e[i];
  if(v){const f=e.slice();f[i]--;add(f,2*v*c);}
  const f=e.slice();f[i]++;add(f,-(2*deg+m)*c);
 }
 return out;
}
function pow(x,j){let b=1;for(;j;j>>=1,x=M(x*x))if(j&1)b=M(b*x);return b}
function evaluate(poly,x){
 let y=0;for(const [k,c]of poly)y=M(y+c*k.split(",").map(Number).reduce((a,e,i)=>M(a*pow(x[i],e)),1));
 return y;
}
let sphere=0;
for(let a=0;a<6;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<4;d++){
 const e=[a,b,c,d],D=a+b+c+d,k=e.join(","),I=new Map([[k,1]]),O=new Map([[k,M(-4*(D*D+(m-1)*D)-m*m)]]);
 for(let j=0;j<n;j++)if(e[j]>=2){const f=e.slice();f[j]-=2;O.set(f.join(","),4*e[j]*(e[j]-1));}
 const pieces=e.map((_,j)=>polyShift(polyShift(I,j),j));
 for(const y of [[1,2,3],[3,1,4],[0,2,5],[1,0,0],[0,0,0],[9,5,2]]){
  const r=y.reduce((v,z)=>v+z*z,0),t=pow(r+1,P-2),x=[...y.map(z=>M(2*z*t)),M((1-r)*t)];
  A(x.reduce((v,z)=>M(v+z*z),0)===1,"unit sphere");
  A(M(pieces.reduce((v,p)=>v+evaluate(p,x),0))===evaluate(O,x),"S3 ordering");
  sphere++;
 }
}
const inc=[1,-1,1,-1],Hplus=inc.map(x=>inc.map(y=>x*y)),Hminus=tm(Hplus,-1);
for(let i=0;i<4;i++)for(let j=0;j<4;j++)A(M(mm(Hplus,Hplus)[i][j])===M(4*Hplus[i][j]),"signed rank-one plaquette Hessian");
let contact=0;
for(const t of [0.001,0.13,0.25,0.6,3]){
 const cplus=9+3*Math.exp(-8*t),cminus=9+3*Math.exp(8*t);
 A(cminus>cplus&&cminus-cplus>=48*t*Math.exp(-8*t),"nonflat contact at every positive flow time");contact++;
}
console.log(JSON.stringify({matrices,sphericalOrdering:sphere,oneFacePositiveTimeContact:contact}));
