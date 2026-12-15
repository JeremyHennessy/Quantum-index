// Node, no dependencies. Verify actual gradient torque and covariant residual independently.
const zero=[0,0,0], one=[1,0,0,0], mod=(i,L)=>(i+L)%L;
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], im=x=>x.slice(1), prod=xs=>xs.reduce(mul,one);
const add=(a,b)=>a.map((x,i)=>x+b[i]), neg=a=>a.map(x=>-x), sub=(a,b)=>add(a,neg(b)), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const adj=(a,v)=>im(prod([a,[0,...v],inv(a)])), Q=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const units=[one,...Q,...Array.from({length:16},(_,k)=>Array.from({length:4},(_,i)=>(k>>i&1)?0.5:-0.5))];
let seed=135191, rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}, pick=()=>units[(rand()>>>12)%units.length];
let runs=0, tests=0,witness=0,smears=0;
for(const L of [3,4,5,6]) for(let sample=0;sample<10;sample++){
 const V=L**3, dims=[1,L,L**2], shift=(x,i,s)=>x+(mod(Math.floor(x/dims[i])%L+s,L)-Math.floor(x/dims[i])%L)*dims[i];
 let G=Array.from({length:V},pick);
 const phase=i=>[Math.cos(.03),...Q[i].slice(1).map(x=>Math.sin(.03)*x)];
 let U=Array.from({length:V},(_,x)=>Array.from({length:3},(_,i)=>{
   if(sample===0)return one;
   if(sample===1) return prod([G[x],inv(G[shift(x,i,1)])]);
   if(sample===2) return (rand()>>>20)&1?one:neg(one);
   if(sample===3) return x===0&&i<=1?phase(i):x===1&&i===1?phase(2):one;
   if(sample===4||sample===5) return x===0&&i<=1?phase(i):x===1&&i===1?phase(2):one;
   return pick();
 }));
 if(sample===5)U=U.map((row,x)=>row.map((u,i)=>prod([G[x],u,inv(G[shift(x,i,1)])])));
 const trans=(f,x,i,s=1)=>{const y=shift(x,i,s);return adj(s===1?U[x][i]:inv(U[y][i]),f(y))};
 const P=(x,i,j)=>prod([U[x][i],U[shift(x,i,1)][j],inv(U[shift(x,j,1)][i]),inv(U[x][j])]);
 const F=(x,i,j)=>i===j?zero:im(P(x,i,j)), D=(f,x,i)=>sub(f(x),trans(f,x,i)), S=(f,x,i)=>add(f(x),trans(f,x,i,-1));
 const approx=(a,b)=>{if(Math.abs(a-b)>1e-8)throw Error('mismatch '+a+' '+b);tests++;};
 const weights=Array.from({length:V},(_,x)=>((x*1927+shift(x,1,1)*53)%37-18)/8);
 const sum=Array(3).fill(0), exact=Array.from({length:V},()=>Array.from({length:3},()=>[...zero]));
 const curr=Array.from({length:3},()=>Array.from({length:V},()=>Array.from({length:3},()=>[...zero])));
 let cubic=0;
 for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const Ls=[[x,i,1],[shift(x,i,1),j,1],[shift(x,j,1),i,-1],[x,j,-1]];
   const factors=Ls.map(([y,k,s])=>s===1?U[y][k]:inv(U[y][k]));
   const delta=sub(P(x,i,j),one);cubic+=Math.sqrt(dot(delta,delta))**3;
   for(let a=0;a<4;a++){
    const [y,k,s]=Ls[a], grad=Q.map(q=>-prod(factors.map((u,b)=>a!==b?u:s===1?mul(q,u):neg(mul(u,q))))[0]);
    exact[y][k]=add(exact[y][k],grad);
    const nu=i+j-k; curr[nu][y][k]=add(curr[nu][y][k],(a===0||a===3)?grad:neg(grad));
   }
   const k=3-i-j;
   const pp=(a,b,c)=>prod([U[x][a],U[shift(x,a,1)][b],U[shift(shift(x,a,1),b,1)][c]]);
   const head=mul(pp(i,j,k),inv(pp(k,j,i)));
   const move=(d,a,b)=>prod([U[x][d],P(shift(x,d,1),a,b),inv(U[x][d])]);
   for(const wp of [prod([P(x,i,j),move(j,i,k),P(x,j,k)]),prod([move(i,j,k),P(x,i,k),move(k,i,j)])])
     wp.forEach((v,l)=>approx(v,head[l]));
 }
 for(let nu=0;nu<3;nu++){
  let raw=0;
  for(let x=0;x<V;x++)for(let i=0;i<3;i++) {
    const fi=y=>F(y,i,nu); const comb=i===nu?zero:S(fi,x,nu);
    curr[nu][x][i].forEach((v,l)=>approx(v,comb[l]));
    if(nu===0){
     let g=zero;
     for(let j=0;j<3;j++){if(i===j)continue; const f=y=>F(y,i,j);g=add(g,sub(f(x),trans(f,x,j,-1)));}
     exact[x][i].forEach((v,l)=>approx(v,g[l]));
    }
    sum[nu]+=dot(exact[x][i],curr[nu][x][i]);
    raw+=weights[x]*dot(exact[x][i],curr[nu][x][i]);
  }
  let reduced=0,smear=0;
  for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const fi=y=>F(y,i,nu),fj=y=>F(y,j,nu),f=y=>F(y,i,j);
   const E=y=>sub(sub(D(fi,y,j),D(fj,y,i)),D(f,y,nu));
   const C=(a,g)=>sub(D(y=>S(g,y,nu),x,a),S(y=>D(g,y,a),x,nu));
   const r=dot(f(x),add(S(E,x,nu),sub(C(j,fi),C(i,fj))));
   reduced+=r;smear+=weights[x]*r;
   const yf=shift(x,nu,1);
   smear+=(weights[yf]-weights[x])*dot(f(x),trans(f,x,nu));
   const yj=shift(x,j,1),yi=shift(x,i,1);
   smear+=(weights[x]-weights[yj])*dot(f(x),trans(y=>S(fi,y,nu),x,j));
   smear-=(weights[x]-weights[yi])*dot(f(x),trans(y=>S(fj,y,nu),x,i));
  }
  approx(reduced,sum[nu]);approx(smear,raw);smears++;
  if(sample<3)approx(reduced,0);
  if(Math.abs(reduced)>1000*(cubic+1e-10))throw Error('cubic budget');
 }
 if(sample>=3&&sample<=5){
   const t=.03, want=2*Math.sin(t)**3*(Math.cos(t)-Math.sin(t));
   approx(sum[1],want);witness++;
 }
 runs++;
}
console.log(JSON.stringify({runs,tests,witness,smears}));
