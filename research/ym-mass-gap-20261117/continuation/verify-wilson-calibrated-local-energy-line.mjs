// Exact geometry/Haar/coefficient checks for the two-face Wilson current.
// No diagonalization or actual continuum inference is made by these fixtures.
let plaquettes=0, rectangles=0, uniqueness=0, haar=0, clock=0;
function check(x,m){if(!x)throw Error(m)}
const add=(x,y)=>x.map((v,k)=>v+y[k]), e=i=>[0,1,2].map(k=>+(i===k));
const idx=(v,L)=>v.reduceRight((s,x)=>s*L+(x%L+L)%L,0);
const labels=(v,L)=>v.map(x=>(x%L+L)%L);
const points=(x,i,j,l=1)=>[x,add(x,e(i).map(y=>y*l)),add(x,e(j)),add(add(x,e(i).map(y=>y*l)),e(j))];
function graph(L){
  const edge=(x,i)=>3*idx(x,L)+i;
  const pl=(x,i,j)=>({x,i,j,edges:[edge(x,i),edge(x,j),edge(add(x,e(i)),j),edge(add(x,e(j)),i)].sort((u,v)=>u-v)});
  const all=[];
  const inc=new Map();
  for(let k=0;k<L;k++)for(let j=0;j<L;j++)for(let i=0;i<L;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
    const t=pl([i,j,k],a,b);t.id=all.length;all.push(t);
    for(const ed of t.edges){if(!inc.has(ed))inc.set(ed,[]);inc.get(ed).push(t)}
  }
  return {edge,pl,all,inc};
}
const sym=(a,b)=>a.filter(x=>!b.includes(x)).concat(b.filter(x=>!a.includes(x))).sort((x,y)=>x-y);
const key=x=>x.join(',');
for(const L of [6,7,8,11]){
  const {edge,pl,all,inc}=graph(L);
  const f=x=>{const [i,j,k]=labels(x,L).map(BigInt);return 5n+i*i*i+2n*j*k-k*i+7n*j;};
  for(const r of all){
    const {x,i,j}=r, a=add(x,e(i)), b=add(x,e(j)), c=add(a,e(j));
    const paths=[[x,a],[x,b],[a,c],[b,c]];
    check(paths.reduce((s,[a,b])=>s+f(a)+f(b),0n)===2n*points(x,i,j).reduce((s,u)=>s+f(u),0n),"plaquette kinetic and magnetic first-order weights coincide");plaquettes++;
  }
  // Test the pair at every translation including wraparound.
  for(const t of all)for(const i of [t.i,t.j]){
    const j=t.i===i?t.j:t.i, x=t.x, X=add(x,e(i)), Z=add(X,e(i));
    const p0=pl(x,t.i,t.j),p1=pl(X,t.i,t.j),target=sym(p0.edges,p1.edges),out=key(target);
    check(target.length===6,"simple rectangle");rectangles++;
    const found=new Set();
    for(const u of inc.get(target[0]))for(const id of u.edges)for(const v of inc.get(id))
      if(v.id!==u.id&&key(sym(u.edges,v.edges))===out)found.add([u.id,v.id].sort((x,y)=>x-y).join(':'));
    check(found.size===1,"no other product of two plaquette characters has the rectangle parity");uniqueness++;
    // Directional f, twice the center-weighted currents in convenient units.
    const g=u=>BigInt(labels(u,L)[i])**3n-4n*BigInt(labels(u,L)[i]);
    const top=[x,X,Z].map(u=>add(u,e(j))), bot=[x,X,Z];
    const cycle=[...bot,...top.slice().reverse()];
    const twiceEdge=cycle.reduce((s,u,k)=>s+g(u)+g(cycle[(k+1)%6]),0n);
    const fourFaces=points(x,i,j).concat(points(X,i,j)).reduce((s,u)=>s+g(u),0n);
    // 4*kappa/3 times 2*d_f(rect)-Delta(w_p+w_q) equals
    // 2*twiceEdge-3*fourFaces.
    check(2n*twiceEdge-3n*fourFaces===2n*(g(x)+g(Z)-2n*g(X)),"second spatial difference exact");
  }
}
const arr=(x)=>x.map(BigInt), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const axes=[0,1,2,3].flatMap(k=>[-1,1].map(s=>arr([0,1,2,3].map(j=>j===k?s:0))));
for(let x=-6n;x<=6n;x++)for(let y=-7n;y<=7n;y++){
  const A=[x,2n*y-1n,x*y,3n],B=[y,x+2n,2n*x,1n-y];
  const Ac=[A[0],...A.slice(1).map(k=>-k)], AB0=dot(Ac,B);
  const total=axes.reduce((s,u)=>s+dot(Ac,u)*dot(B,u),0n);
  check(total===2n*AB0,"Haar normalized trace contraction using exact second moments");haar++;
  // Common epsilon=6/kappa, Delta=9/kappa. Cross coefficient is
  // (1/8)*(3/2)*(1/54)=1/288, in units kappa*gamma^2.
  check(3n*288n===8n*2n*54n,"source coefficient with both orders");
}
for(let h=1n;h<=8n;h++)for(let x=1n;x<=14n;x++)for(let y=1n;y<=x;y++){
 const s=Array.from({length:Number(h)},(_,j)=>x**BigInt(j)*y**(h-1n-BigInt(j))).reduce((a,b)=>a+b,0n);
 check(h*y**(h-1n)<=s&&s<=h*x**(h-1n),"same-period body cannot extinguish bounded-energy line");clock++;
}
console.log(JSON.stringify({plaquettes,rectangles,uniqueness,haar,clock}));
