// Checks independent of the compact-operator proof.
// No network, randomness, physical spectral cutoff or state-selection steps.
const ok=(x,m)=>{if(!x)throw Error(m)};
const N=8, d=[0n,0n,3n,3n,8n,15n,15n,24n];
const M=fn=>Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>fn(i,j)));
const map=(a,fn)=>M((i,j)=>fn(a[i][j],i,j));
const add=(a,b)=>map(a,(x,i,j)=>x+b[i][j]);
const mul=(a,b)=>M((i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0n));
const scl=(g,a)=>map(a,x=>g*x);
const comm=(a,b)=>add(mul(a,b),scl(-1n,mul(b,a)));
const eql=(a,b)=>a.every((row,i)=>row.every((v,j)=>v===b[i][j]));
const tr=a=>M((i,j)=>a[j][i]);
const D=M((i,j)=>i===j?d[i]:0n);
const Z=M(()=>0n);
const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
const ds=d.flatMap(a=>d.map(b=>a>=b?a-b:b-a)).filter(x=>x>0n);
const L=ds.reduce((x,y)=>x*y/gcd(x,y),1n);
const res=a=>map(a,(x,i,j)=>d[i]===d[j]?x:0n);
const anti=a=>map(a,(x,i,j)=>d[i]===d[j]?0n:L*x/(d[i]-d[j]));
const normId=Array.from({length:N},(_,i)=>d[i]).join(",");
ok(normId==="0,0,3,3,8,15,15,24","electric grading");
let matrixChecks=0, signedResonance=0, nontrivialSecond=0;
for(let salt=0;salt<32;salt++){
 const blocks=Array.from({length:7},(_,p)=>M((i,j)=>{
   const a=Math.min(i,j),b=Math.max(i,j);
   return BigInt(((a+2)*(9+b)*(p+salt+3)+13*a*b+11*p*salt)%29-14);
 }));
 const V=blocks.reduce(add,Z), R=res(V), Y=anti(V);
 for(const v of blocks){
   const X=anti(v), r=res(v);ok(eql(comm(D,r),Z),"resonant block not exact");
   ok(eql(tr(X),scl(-1n,X)),"inverse commutator is not skew");
   ok(eql(comm(D,X),scl(L,add(v,scl(-1n,r)))),"signed inverse clock");
   matrixChecks+=3;
 }
 for(let seed=0;seed<7;seed++){
   const Vf=blocks.reduce((s,v,j)=>add(s,scl(BigInt((seed+2*j)%7-3),v)),Z);
   const Rf=res(Vf), Yf=anti(Vf), A=comm(R,Rf), B=comm(Y,Rf);
   ok(eql(comm(D,B),scl(L,comm(add(V,scl(-1n,R)),Rf))),"first signed cancellation");
   if(A.some(row=>row.some(x=>x<0n)))signedResonance++;
   if(!eql(comm(V,B),Z))nontrivialSecond++;
   matrixChecks++;
   for(const g of [0n,1n,2n,7n,-3n]){
     const H=add(D,scl(g,V));
     const left=scl(L,comm(H,Rf)), right=add(add(scl(g*L,A),scl(g,comm(H,B))),scl(-g*g,comm(V,B)));
     ok(eql(left,right),"second order resonance identity");
     ok(eql(scl(L,Vf),add(add(scl(L,Rf),comm(H,Yf)),scl(-g,comm(V,Yf)))),"observable identity");
     matrixChecks+=2;
   }
 }
}
ok(nontrivialSecond>=220&&signedResonance>=220,"second term or signed interaction degenerate");

// Literal translates and corner/edge stencil; also exercises periodic wrapping.
const lens=[4,5,6];
const coords=[];
for(let x=0;x<lens[0];x++)for(let y=0;y<lens[1];y++)for(let z=0;z<lens[2];z++)coords.push([x,y,z]);
const dirs=[[1,0,0],[0,1,0],[0,0,1]], ori=[[0,1],[0,2],[1,2]];
const av=(x,y)=>x.map((u,j)=>u+y[j]);
const nv=x=>x.map(u=>-u);
const ca=(a,b)=>[a[0]+b[0],a[1]+b[1]],cs=(a,x)=>[a[0]*x,a[1]*x],cabs=a=>Math.hypot(...a);
const cd=(a,b)=>ca(a,cs(b,-1));
const close=(x,y,m)=>ok(Math.abs(x-y)<=1e-9*Math.max(1,Math.abs(x),Math.abs(y)),m);
const F=(k,x)=>{const t=2*Math.PI*k.reduce((s,u,j)=>s+x[j]*u/lens[j],0);return [Math.cos(t),Math.sin(t)];};
const fval=x=>{const y=x.map((u,j)=>(u%lens[j]+lens[j])%lens[j]);return ((13*y[0]+17*y[1]+19*y[2]+y[0]*y[2]*31)%23)-11;};
const form=(x,i,j)=>[x,av(x,dirs[i]),av(x,dirs[j]),av(av(x,dirs[i]),dirs[j])];
const avg=(sites,k)=>cs(sites.map(x=>F(k,x)).reduce(ca,[0,0]),1/sites.length);
const dot=sites=>sites.reduce((s,x)=>s+fval(x),0)/sites.length;
let geometry=0, l1Checks=0;
for(const p of ori)for(const q of ori)for(const h of [[0,0,0],...dirs,...dirs.map(nv)]){
 const p0=form([0,0,0],...p),q0=form(h,...q);
 const hcost=h.reduce((s,u)=>s+Math.abs(u),0);
 for(const k of coords){
  const den=Math.hypot(...dirs.map(e=>cabs(cd(F(k,e),[1,0]))));
  ok(cabs(cd(avg(q0,k),avg(p0,k)))<=(hcost+4)*den+1e-12,"difference multiplier");
  for(const j of p)ok(cabs(cd(avg(p0,k),avg([[0,0,0],dirs[j]],k)))<=3*den+1e-12,"current multiplier");
  if(k.every(x=>x===0))close(cabs(cd(avg(q0,k),avg(p0,k))),0,"rest cancellation");
  geometry+=3;
 }
 const diff=coords.reduce((s,x)=>s+Math.abs(dot(q0.map(y=>av(x,y)))-dot(p0.map(y=>av(x,y)))),0);
 const grad=dirs.reduce((s,e)=>s+coords.reduce((a,x)=>a+Math.abs(fval(av(x,e))-fval(x)),0),0);
 ok(diff<=(hcost+4)*grad,"L1 telescoping");l1Checks++;
}

// Independently verify the two-leg thermal Parseval convention on mixed nonsymmetric
// local matrices, weighted by distinct positive state occupancies not approximated by uniform weights.
const co=(x,i,j)=>((x[0]+3*x[1]+11*x[2]+(i+1)*(j+2)*17+j*x[2]*19)%31)-15;
const noc=6;
const w=Array.from({length:noc},(_,i)=>2**(-i));const wn=w.reduce((a,b)=>a+b,0);
const pw=(i,j)=>(w[i]+w[j])/(2*wn);
let parseval=0;
for(let i=0;i<noc;i++)for(let j=0;j<noc;j++){
 const A=coords.reduce((s,x)=>s+pw(i,j)*co(x,i,j)**2,0)/coords.length;
 const B=coords.reduce((s,k)=>{
  const sums=coords.reduce((v,x)=>ca(v,cs(F(k,x),co(x,i,j))),[0,0]);
  return s+pw(i,j)*cabs(sums)**2;
 },0)/coords.length**2;
 close(A,B,"two-leg complex Fourier Parseval");parseval++;
}

// Four-state soft-line control. The exact Schur determinant on the low block
// is equivalent to (E(1-E)+g²)(E(2-E)+g²)-E²g²=0.
// Intervals use independent bisection; the analytical asymptotic is in the note.
const det=(E,g)=>(E*(1-E)+g*g)*(E*(2-E)+g*g)-E*E*g*g;
function root(lo,hi,g){
 let a=det(lo,g);ok(a*det(hi,g)<0,"Schur interval");
 for(let t=0;t<55;t++){
  const m=(lo+hi)/2,z=det(m,g);if(z===0)return m;
  if(z*a>0){lo=m;a=z;}else hi=m;
 }
 return (lo+hi)/2;
}
const vector=(E,g,first)=>{
 const h=E/g;
 const x=first?[1,-g*E/((2-E)*E+g*g)]:[-g*E/((1-E)*E+g*g),1];
 const q=Math.hypot(...x, ...x.map(v=>h*v));
 return [...x,...x.map(v=>h*v)].map(v=>v/q);
};
let softGaps=0, softLines=0;
for(const g of [1/16,1/32,1/64,1/128,1/256,1/1024]){
 const s=g*g,a=root(-1.2*s,-.8*s,g),b=root(-.65*s,-.35*s,g);
 ok(Math.abs((b-a)/s-.5)<4*s,"true soft positive difference");
 const u=vector(a,g,true), v=vector(b,g,false);
 close(u.reduce((t,x,i)=>t+x*v[i],0),0,"soft eigenvectors orthogonal");
 const Vrow=[v[2],v[3],v[0]+v[3],v[1]+v[2]];
 const m=u.reduce((t,x,i)=>t+x*Vrow[i],0);
 const bySchur=a*b/(g*g)*(u[0]*v[1]+u[1]*v[0]);
 close(m,bySchur,"independent soft source line");
 ok(Math.abs(m/s-.5)<6*s&&m>0,"positive soft source weight");
 softGaps++;softLines++;
}
console.log(JSON.stringify({matrixChecks, signedResonance, nontrivialSecond, geometry, l1Checks, parseval, softGaps, softLines}));
