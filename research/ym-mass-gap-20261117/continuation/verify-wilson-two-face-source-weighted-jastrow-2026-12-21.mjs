const sq=x=>x*x;
let checks=0;
const ck=x=>{if(!x)throw Error('check '+checks);checks++};
function moments(k){
 const M=16000,h=Math.min(8*k,55)/M;
 const m=Array(7).fill(0);
 for(let j=0;j<M;j++){
  const u=h*(j+.5),w=Math.exp(-u)*Math.sqrt(u*(1-u/(8*k)));
  let v=w;for(let l=0;l<=6;l++,v*=u)m[l]+=v;
 }
 return m.map(x=>x/m[0]);
}
function multinomialTerm(m,terms){
 return terms.reduce((s,[i,j,c])=>s+c*m[i]*m[j],0);
}
const mul=(a,b)=>a.flatMap(([i,j,c])=>b.map(([x,y,d])=>[i+x,j+y,c*d]));
function trial(R,t,weighted){
 const k=Math.abs(t),s=Math.sign(t),lam=k/R,m=moments(k);
 const W=[[0,0,-2*m[1]],[1,0,1],[0,1,1]];
 const weights=weighted?mul(W,W):[[0,0,1]];
 const E=poly=>multinomialTerm(m,mul(weights,poly))/multinomialTerm(m,weights);
 const A=s/(4*lam)-2/R-8*lam/3,B=1/(3*R);
 const r=[[1,0,A],[0,1,A],[2,0,B],[0,2,B]];
 const rad=E(mul(r,r))-sq(E(r));
 const g=[[1,0,.5/k],[2,0,-1/(16*k*k)]],g2=g.map(([i,j,c])=>[j,i,c]);
 const angular=sq(8*k*k/(3*R))*E(mul(g,g2))/3;
 return rad+angular;
}
const f=(l,s,w)=>w?11*sq(s/(4*l)-8*l/3)+4*l*l:3*sq(s/(4*l)-8*l/3)+4*l*l/3;
const out=[];
for (const w of [false,true]){
 const c=w?(Math.sqrt(2035)-44)/3:Math.sqrt(17)-4;
 const L=(w?(11/16)/(740/9):(3/16)/(68/3))**.25;
 ck(Math.abs(f(L,1,w)-c)<1e-12);
 for(let i=1;i<6000;i++)for(const s of [-1,1])ck(f(i/1500,s,w)>c-1e-13);
 for(const s of [-1,1])for(const l of [.22,L,.46,.91,2.7]){
  const v=trial(8192,s*l*8192,w);
  ck(Math.abs(v-f(l,s,w))<.012);
 }
 out.push({w,L,c,scaled:trial(8192,L*8192,w)});
}
console.log(JSON.stringify({checks,out}));
