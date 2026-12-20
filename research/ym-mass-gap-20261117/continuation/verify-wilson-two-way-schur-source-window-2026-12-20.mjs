// Exact finite-matrix replay; analytic identities are proved in the note.
let count=0;
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>q(-a[0],a[1]);
const sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const sm=a=>a.reduce(add,q(0));
const I=[[q(1),q(0)],[q(0),q(1)]], diag=(a,b)=>[[a,q(0)],[q(0),b]];
const tr=a=>a[0].map((_,j)=>a.map(r=>r[j]));
const mm=(a,b)=>a.map(r=>tr(b).map(c=>sm(r.map((x,i)=>mul(x,c[i])))));
const pp=(...a)=>a.reduce(mm);
const pm=(a,b)=>a.map((r,i)=>r.map((u,j)=>add(u,b[i][j])));
const mn=a=>a.map(r=>r.map(neg)),ms=(a,b)=>pm(a,mn(b));
const inv=a=>{const [[x,y],[z,w]]=a,d=sub(mul(x,w),mul(y,z));return [[w,neg(y)],[neg(z),x]].map(r=>r.map(e=>div(e,d)))};
const eq=(a,b)=>a.forEach((r,i)=>r.forEach((u,j)=>{if(sub(u,b[i][j])[0]!==0n)throw Error('matrix equality '+count);count++;}));
for(let i=1;i<=21;i++)for(let j=1;j<=17;j++){
  const cos=(k)=>q(10000-k*k,10000+k*k),sin=k=>q(200*k,10000+k*k);
  const R=[[q(3,5),q(-4,5)],[q(4,5),q(3,5)]];
  const T=pp(diag(cos(i),cos(j+3)),R),Y=pp(diag(sin(i),sin(j+3)),R);
  const H=diag(q(i,500),q(j+30,480)),D=diag(q(4+i,2),q(9+j,3)),Di=inv(D),Di2=mm(Di,Di);
  const B=mm(ms(mm(Y,H),mm(D,Y)),inv(T));
  const A=mm(ms(mm(T,H),mm(tr(B),Y)),inv(T));
  eq(A,tr(A));
  eq(pm(mm(A,T),mm(tr(B),Y)),mm(T,H));eq(pm(mm(B,T),mm(D,Y)),mm(Y,H));
  eq(pm(mm(tr(T),T),mm(tr(Y),Y)),I);
  const G=pm(I,pp(tr(B),Di2,B)),S=ms(A,pp(tr(B),Di,B)),H2=mm(H,H);
  const rhs=mn(pp(tr(B),Di2,Y,H2));
  eq(ms(mm(S,T),pp(G,T,H)),rhs);
  const X=mn(mm(Di,B)), L=[...A.map((r,i)=>[...r,...tr(B)[i]]),...B.map((r,i)=>[...r,...D[i]])], J=[...I,...X];
  const RR=mm(inv(G),S), escape=[...mm(tr(B),Di),...I];
  eq(ms(mm(L,J),mm(J,RR)),pp(escape,mn(X),RR));
  eq(mm(tr(J),J),G);
  const full=[...T,...Y], graph=pp(J,inv(G),tr(J)), id4=Array.from({length:4},(_,r)=>Array.from({length:4},(_,c)=>q(r===c?1:0)));
  eq(mm(graph,graph),graph);eq(graph,tr(graph));
  const diff=ms(Y,mm(X,T));
  eq(diff,pp(Di,Y,H));
  const projectionDiff=mm(ms(id4,graph),full);
  eq(projectionDiff,mm(ms(id4,graph),[...[I[0].map(()=>q(0)),I[1].map(()=>q(0))],...diff]));
  const C=pp(tr(Y),Di,Y),E=pp(tr(Y),Di2,Y);
  eq(ms(pp(tr(T),G,T),I),pm(mn(pm(mm(C,H),mm(H,C))),pp(H,E,H)));
  if(sub(rhs[0][1],q(0))[0]===0n&&sub(rhs[1][0],q(0))[0]===0n)throw Error("degenerate fixture");
}
console.log(JSON.stringify({checks:count,matrices:357}));