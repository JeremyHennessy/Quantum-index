// Exact finite graph projection and determinant checks, no simulation of Wilson measure.
const ok=(v,why)=>{if(!v)throw Error(why)};
const near=(a,b,e=1e-10)=>Math.abs(a-b)<=e*(1+Math.abs(a)+Math.abs(b));
const make=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
function plus(u,v){return u.reduce((s,x,i)=>s+x*v[i],0)}
function det(A){
 let M=A.map(r=>[...r]),z=1;
 for(let k=0;k<M.length;k++){let p=M[k][k];ok(p>1e-12,"SPD determinant");z*=p;
  for(let i=k+1;i<M.length;i++){const a=M[i][k]/p;for(let j=k+1;j<M.length;j++)M[i][j]-=a*M[k][j]}
 }return z;
}
function cycle(n){
 const p=make(n,(i,j)=>Number(i===j)-1/n);
 return p;
}
function torus(){
 const n=3,ix=(x,y)=>(x+3)%3*3+(y+3)%3,D=[];
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(const [a,b] of [[1,0],[0,1]]){
  const u=Array(n*n-1).fill(0),i=ix(x,y),j=ix(x+a,y+b);if(i)u[i-1]-=1;if(j)u[j-1]+=1;D.push(u);
 }
 const cols=D[0].map((_,i)=>D.map(v=>v[i])),Q=[];
 for(const c of cols){const v=[...c];for(const q of Q){const dot=plus(v,q);for(let i=0;i<v.length;i++)v[i]-=dot*q[i]}const norm=Math.sqrt(plus(v,v));Q.push(v.map(k=>k/norm))}
 return make(D.length,(i,j)=>Q.reduce((v,q)=>v+q[i]*q[j],0));
}
let projectors=0,weights=0,determinants=0,mgfMix=0,limitation=0;
for(const P of [cycle(4),cycle(9),cycle(13),torus()]){
 const n=P.length;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){ok(near(plus(P[i],P[j]),P[i][j]),"orthogonal cut-gradient projector");projectors++}
 for(let k=0;k<60;k++){
  const w=P.map((_,i)=>((i+3)*7*(k+1)%23)/23), p=w.map((u,i)=>u*P[i][i]).reduce((a,b)=>a+b,0);
  const m=Math.max(...w),K=make(n,(i,j)=>Math.sqrt(w[i]*w[j])*P[i][j]);
  ok(near(K.reduce((a,row,i)=>a+row[i],0),p),"weighted trace"); weights++;
  for(const t of [.04,.2,.49,.9]){
   const l=-2*Math.log(det(make(n,(i,j)=>Number(i===j)-t*K[i][j])));
   ok(l>=2*t*p-1e-10&&l<=2*t*p/(1-t*m)+1e-10,"rank-local determinant log bound");determinants++;
  }
 }
}
for(let k=2;k<40;k++){
 const a=1/k,p=1/3,s=k/7,actual=Math.log(1-p+p*Math.exp(s*s*a/2));
 ok(actual<s*s*a/2,"same common-scale mixture passes subgaussian directional control");mgfMix++;
 const diagonal=1-a,means=2*diagonal,gaussianCov=2*a*a;
 const mixed=p*gaussianCov+p*(1-p)*means**2;
 ok(mixed>.2&&mixed>=p*(1-p)*means**2&&gaussianCov<2,"connected energies survive domination");limitation++;
}
console.log(JSON.stringify({projectors,weights,determinants,mgfMix,limitation}));
