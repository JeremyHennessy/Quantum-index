// Exact guarded finite-difference and transfer identities. Run with Node.
function run(out=console.log){
 const assert=(v,s)=>{if(!v)throw Error(s)},n=34,z=()=>Array(n).fill(0n),sum=a=>a.reduce((s,x)=>s+x,0n);
 const D=a=>a.map((_,i)=>a[(i+1)%n]-a[(i+n-1)%n]),mul=(a,b)=>sum(a.map((x,i)=>x*b[i]));
 let state=819;const rand=()=>BigInt(((state=(Math.imul(state,1664525)+1013904223)>>>0)%13)-6);
 let ward=0,shape=0,tilt=0,rare=0,weighted=0,previous=null;
 for(let t=0;t<192;t++){
  const E=z().map(rand),J=[z().map(rand),z().map(rand),z().map(rand)],S=Array.from({length:3},()=>Array.from({length:3},()=>z().map(rand)));
  for(let i=0;i<3;i++)for(let j=0;j<i;j++)S[i][j]=S[j][i];
  const q=[rand(),rand(),rand()],chi=z().map((_,i)=>i>4&&i<n-5?rand():0n);
  const JJ=J.map(D),E0=D(E).map((x,t)=>x+sum(q.map((a,i)=>a*J[i][t])));
  const F=JJ.map((u,i)=>u.map((x,t)=>x-sum(q.map((a,j)=>a*S[j][i][t]))));
  const phi=D(D(chi)),Z=E.map((_,t)=>sum(q.flatMap((x,i)=>q.map((y,j)=>x*y*S[i][j][t]))));
  const target=mul(phi,E),pred=-mul(chi,Z)-mul(D(chi),E0)-sum(q.map((x,i)=>x*mul(chi,F[i])));
  assert(target===pred,"signed finite-mesh Ward residual");ward++;
  for(const e of [0,1])for(const k of [0,1])
    assert(mul(phi,phi.map((_,i)=>(i%2===e)?(k?BigInt(i):1n):0n))===0n,"affine parity boundary mode");shape+=4;
  for(const [a,b] of [[1n,2n],[3n,4n],[5n,5n],[9n,7n],[19n,5n]]){
    const w=chi.map((_,i)=>a**BigInt(i)*b**BigInt(n-1-i));
    assert(mul(phi,w)*a*a*b*b===mul(chi,w)*(a*a-b*b)**2n,"exact finite-step spectral multiplier");tilt++;
  }
  // A retained exterior mixture commutes with the linear identity, with no independence.
  const p=1n+BigInt(t%11);if(previous){assert(p*target+(12n-p)*previous[0]===p*pred+(12n-p)*previous[1],"grouped exterior linearity");weighted++;}previous=[target,pred];
 }
 for(let k=1;k<=38;k++){
  const pi=2**(-12*k), u=pi**(-1/3);
  const L2=u*Math.sqrt(pi*(1-pi)),L4=u*(pi*(1-pi)**4+(1-pi)*pi**4)**.25;
  assert(L2<2**(-1.99*k)&&L4>.99*2**k,"rare exterior Ward dual norm obstruction");rare++;
 }
 out(JSON.stringify({exact_discrete_ward:ward,parity_boundary_checks:shape,exact_transfer_multipliers:tilt,grouped_exterior_checks:weighted,rare_norm_controls:rare}));
}
run();
