// Independent quaternion differential and direct Gauss horizontal projection. Node standalone.
const I=[1,0,0,0],Z=[0,0,0], q=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], im=x=>x.slice(1), pure=x=>[0,...x], prod=xs=>xs.reduce(mul,I);
const add=(u,v)=>u.map((x,i)=>x+v[i]), sub=(u,v)=>u.map((x,i)=>x-v[i]), dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
const scl=(u,a)=>u.map(x=>a*x), adj=(g,v)=>im(prod([g,pure(v),inv(g)]));
const exp=v=>{const n=Math.sqrt(dot(v,v));return n?[Math.cos(n),...scl(v,Math.sin(n)/n)]:I};
let checks=0,fields=0,flatChecks=0, seed=4771, largestFlat=0;
const ran=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32-.5};
const close=(a,b,tol=1e-8)=>{if(Math.abs(a-b)>tol)throw Error("mismatch "+a+" "+b);checks++};
for(const L of [3,4])for(let mode=0;mode<7;mode++){
 const V=L**3,dims=[1,L,L*L];
 const X=(x,j,d)=>{const k=Math.floor(x/dims[j])%L;return x+((k+d+L)%L-k)*dims[j]};
 const W=Array.from({length:V},()=>exp([4*ran(),4*ran(),4*ran()]));
 const U=Array.from({length:V},(_,x)=>Array.from({length:3},(_,i)=>{
   if(mode===0)return I;
   if(mode===1)return prod([W[x],inv(W[X(x,i,1)])]);
   if(mode===2)return prod([W[x],exp([.31*(i+1),0,0]),inv(W[X(x,i,1)])]);
   const amp=[0,0,0,.001,.008,.125,3][mode], g=exp([amp*ran(),amp*ran(),amp*ran()]);
   return mode===3?g:prod([W[x],g,inv(W[X(x,i,1)])]);
 }));
 const flat=mode<3, G=(x,i)=>U[x][i], Lf=(x,i)=>9*x+3*i;
 const shift=(u,x,i,s,f)=>{const n=X(x,i,s);return adj(s===1?u[x][i]:inv(u[n][i]),f(n))};
 const col=(x,k)=>{const v=Array(9*V).fill(0);
   for(let j=0;j<3;j++){
     v[Lf(x,j)+k]=1;const y=X(x,j,-1),t=adj(G(y,j),im(q[k]));
     for(let l=0;l<3;l++)v[Lf(y,j)+l]-=t[l];
   }
   return v;
 };
 const ortho=[];
 for(let x=0;x<V;x++)for(let k=0;k<3;k++){
   let v=col(x,k);for(let sweep=0;sweep<2;sweep++)for(const z of ortho)v=sub(v,scl(z,dot(v,z)));
   const n=Math.sqrt(dot(v,v));if(n>1e-8)ortho.push(scl(v,1/n));
 }
 let a=Array.from({length:9*V},ran);
 for(const z of ortho)a=sub(a,scl(z,dot(a,z)));
 const A=(x,i)=>a.slice(Lf(x,i),Lf(x,i)+3);
 for(let x=0;x<V;x++)for(let k=0;k<3;k++)close(dot(a,col(x,k)),0);
 const P=(u,x,i,j)=>prod([u[x][i],u[X(x,i,1)][j],inv(u[X(x,j,1)][i]),inv(u[x][j])]);
 const current=(u,x,i,j)=>i===j?Z:add(im(P(u,x,i,j)),shift(u,x,j,-1,y=>im(P(u,y,i,j))));
 const vary=(t)=>U.map((row,x)=>row.map((u,i)=>mul(exp(scl(A(x,i),t)),u)));
 const plus=vary(1e-5),minus=vary(-1e-5);
 for(let nu=0;nu<3;nu++){
   let direct=0, tangent=0,rearranged=0,residual=0, curv=0;
   for(let x=0;x<V;x++)for(let i=0;i<3;i++){
     const av=A(x,i), b=y=>A(y,nu);
     const D=(f,y,j)=>sub(f(y),shift(U,y,j,1,f)), S=(f,y)=>add(f(y),shift(U,y,nu,-1,f));
     const trial=y=>sub(D(t=>A(t,i),y,nu),D(b,y,i));
     const dc=dot(av,scl(sub(current(plus,x,i,nu),current(minus,x,i,nu)),5e4));
     const dt=dot(av,S(trial,x));
     direct+=dc;tangent+=dt;residual+=dc-dt;
     rearranged-=dot(av,sub(S(y=>D(b,y,i),x),D(y=>S(b,y),x,i)));
     if(i!==nu){const p=P(U,x,i,nu), dr=sub(p,I);curv=Math.max(curv,Math.sqrt(dot(dr,dr)));}
   }
   close(tangent,rearranged,1e-7);
   if(flat){close(direct,0,1e-7);largestFlat=Math.max(largestFlat,Math.abs(direct));flatChecks++;}
   if(Math.abs(direct)>60*curv*dot(a,a)+1e-7)throw Error("unpaid deformation");
   close(direct,tangent+residual,1e-7);
 }
 fields++;
}
console.log(JSON.stringify({checks,fields,flatChecks,largestFlat}));
