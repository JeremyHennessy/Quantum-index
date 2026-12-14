// Exact algebra and literal lattice-origin checks for the first-shell nonzero-momentum line.
// Run: node verify-wilson-first-shell-spacelike-weight-2026-12-14.mjs
const need=(b,m)=>{if(!b)throw Error(m)};
const tally={rationalSlope:0,polynomialIdentities:0,literalElectricSymbols:0,cornerAverages:0,blochControls:0,packedPlaquettes:0,traceScales:0,inverseMomentScales:0};
function char2(l,a){return (l-8n)*(l-a-8n)-8n*a}
need(char2(16n,4n)===0n&&char2(4n,4n)===0n,"axial eigenvalues at the origin");
const derL=2n*16n-4n-16n,minusDerA=16n;
need(minusDerA*3n===derL*4n,"quadratic axial curvature");need(4n*126n===3n*168n,"energy coefficient");
tally.rationalSlope=4;
for(let a=0n;a<=8n;a++)for(let x=-2n;x<=22n;x++){
 need((x-a)*char2(x,a)===(x-(8n+a))**3n+(8n+a)*(x-(8n+a))**2n-64n*a,"full three-orientation characteristic");
 tally.polynomialIdentities++;
}
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
const add=(v,l)=>v.map((x,i)=>x+(i===l?1:0)),axis=[0,1,2];
function stencil(L,b,n,ql,mode){
 const k=axis.map(d=>d===ql?2*Math.PI*mode/L:0), [i,j]=axis.filter(x=>x!==n);
 const a=add(b,i),c=add(b,j),d=add(a,j),xs=[b,a,c,d],E=[[b,a],[c,d],[b,c],[a,d]];
 const fp=v=>{const x=dot(k,v.map(a=>((a%L)+L)%L));return [Math.cos(x),Math.sin(x)]};
 const phase=dot(k,b.map((x,o)=>x+(o===n?0:.5))), cos=Math.cos(phase),sin=Math.sin(phase);
 const avg=xs.map(fp).reduce(([a,b],[c,d])=>[a+c,b+d],[0,0]).map(x=>x/4);
 const ew=E.map(([v,w])=>[fp(v),fp(w)]).flat().reduce(([a,b],[c,d])=>[a+c,b+d],[0,0]).map(x=>.75*x);
 const target=ql===n?1:Math.cos(k[ql]/2);
 need(Math.abs(avg[0]-target*cos)<3e-13&&Math.abs(avg[1]-target*sin)<3e-13,"actual four-corner source multiplier");tally.cornerAverages++;
 need(Math.abs(ew[0]-6*target*cos)<1e-12&&Math.abs(ew[1]-6*target*sin)<1e-12,"current-weighted exact character source");tally.literalElectricSymbols++;
}
for(const L of [8,10,12,16,24,32,64,128,256]){
 const theta=2*Math.PI/L, u=L**(-8), delta=4*Math.sin(theta/2)**2,a=4-delta;
 const Eplus=8+a/2+Math.sqrt(a*a+32*a)/2;
 const drop=delta/2*(1+(40-delta)/(12+Math.sqrt(144-40*delta+delta*delta)));
 need(Math.abs(drop-(16-Eplus))<3e-14&&drop>=delta&&drop<=2*delta,"stable positive axial frequency");
 const nu=drop/168*u*u,d=2*Math.sin(theta/2);
 need(nu>0&&nu<d&&nu*L**18>=4*Math.PI**2/126*.92&&nu*L**18<=4*Math.PI**2/126*1.05,"positive soft line and spacelike side");
 // Principal orientation vector by the literal two-by-two eigenvector, not the derivative formula.
 const b=2*Math.sqrt(2*a),v=[b,Eplus-8],norm=Math.hypot(...v);
 const S=(v[0]*6+v[1]*6*Math.sqrt(2)*Math.cos(theta/2))/(norm*Math.sqrt(3));
 need(S>5.6&&S<=6+1e-14,"nonzero exact electric coefficient");tally.blochControls++;
 for(const o of axis)for(const d of axis)for(const mode of [1,2,L/2-1,L/2]){
  for(const x of [[0,0,0],[L-1,0,L-1],[0,L-1,L-1],[L-1,L-1,L-1]])stencil(L,x,o,d,mode);
 }
 if(L<=16){
  const cells=new Set;let n=0;for(let i=0;i<L;i+=2)for(let j=0;j<L;j+=2)for(let k=0;k<L;k+=2){
   const p=[i,j,k],E=[[p,0],[p,1],[add(p,0),1],[add(p,1),0]];
   for(const [x,e] of E){const m=x.join(",")+";"+e;need(!cells.has(m),"pressure lower packing duplicates an edge");cells.add(m);}
   n++;
  }
  need(n===L**3/8,"wrong pressure packing");tally.packedPlaquettes+=n;
 }
 // Fixed B at each regulator in the actual Gibbs calculation. Here only the scaling identities are checked.
 for(const offset of [0,1,4]){
  const B=.5*Math.log(L)+offset,v=L**3,r=Math.exp(-1.5*B);
  need(Math.abs(v*r**4-Math.exp(-6*offset))<3e-13,"loop heat expansion scaling");tally.traceScales++;
  const e=36*Math.exp(-6*offset-3*Math.exp(-6*offset))*L**(-6);
  need(e>0&&e/v>0&&Math.abs(e*L**6/(36*Math.exp(-6*offset-3*Math.exp(-6*offset)))-1)<3e-15,"true source vs momentum-average normalization");
  need(Math.abs((Math.log(e/v)-Math.log(36)+6*offset+3*Math.exp(-6*offset))/Math.log(L)+9)<2e-14,"momentum average exponent");
  tally.inverseMomentScales++;
 }
}

// The proof uses continuity and one nonzero derivative, not this finite grid.
function dominant(k){
 const c=k.map(x=>2*Math.cos(x/2)),a=c.map(x=>x*x),T=a.reduce((s,x)=>s+x,0),A=c.map((x,i)=>c.map((y,j)=>i===j?T-a[i]:x*y));
 let v=[1,1,1];for(let n=0;n<40;n++){const w=A.map(r=>dot(r,v)),h=Math.hypot(...w);v=w.map(x=>x/h);}
 const w=A.map(r=>dot(r,v));return [dot(w,v),v];
}
let minDrop=Infinity,minOverlap=Infinity,pt=0;
const anchor=[Math.PI/3,0,0],off=[.11,0,0];
for(const dx of [-.02,0,.02])for(const dy of [-.02,0,.02])for(const dz of [-.02,0,.02]){
 const k=[anchor[0]+dx,dy,dz],x=dominant(k);
 for(const a of [-.005,.005])for(const b of [-.005,.005])for(const c of [-.005,.005]){
  const q=[off[0]+a,b,c],l=dominant(k.map((z,i)=>z+q[i]));
  const D=q.map((_,i)=>6*q.filter((_,j)=>j!==i).reduce((s,z)=>s*Math.cos(z/2),1));
  const amp=l[1].reduce((s,z,i)=>s+z*D[i]*x[1][i],0),gap=x[0]-l[0];
  need(gap>.16&&amp>5.9,"same principal band patch");
  minDrop=Math.min(minDrop,gap);minOverlap=Math.min(minOverlap,amp);pt++;
 }
}
tally.principalPatchChecks=pt;
tally.smallestSampledDrop=minDrop;tally.smallestSampledOverlap=minOverlap;


for(const L of [8,10,12,16,24,32,64]){
 const c=Array.from({length:L},(_,j)=>Math.cos(Math.PI*j/L)**2);
 const mean=c.reduce((s,x)=>s+x,0)/L;
 need(Math.abs(mean-.5)<3e-15,"exact circle Fourier average");
 const nrm=3*36*mean*mean;
 need(Math.abs(nrm-27)<2e-13,"positive sign-pair total after division by two");
}
tally.parsevalScales=7;
need(char2(0n,4n)!==0n&&(-4n*4n**3n)!==0n,"zero height not a flat branch");

console.log(JSON.stringify(tally));
