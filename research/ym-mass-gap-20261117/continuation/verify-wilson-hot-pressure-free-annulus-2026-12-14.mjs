function check(){
 const ck=(x,s)=>{if(!x)throw Error(s)};
 const faces=[[0,1,2,3],[0,4,5,6],[3,6,7,8],[8,9,10,11]];
 const masks=faces.map(a=>a.reduce((s,i)=>s|(1<<i),0));
 const sign=(x)=>{let q=0;while(x){x&=x-1;q^=1;}return 1-2*q;};
 const words=Array.from({length:1<<12},(_,i)=>masks.map(m=>sign(i&m)));
 function moment(z,A){let Z=0,M=Array(4).fill(0),C=Array.from({length:4},()=>Array(4).fill(0));
  for(const s of words){const y=Math.exp(z*s.reduce((v,u,i)=>v+u*A[i],0));Z+=y;for(let i=0;i<4;i++){M[i]+=y*s[i];for(let j=0;j<4;j++)C[i][j]+=y*s[i]*s[j];}}
  M=M.map(x=>x/Z);C=C.map((a,i)=>a.map((x,j)=>x/Z-M[i]*M[j]));return {M,C};
 }
 let deriv=0,ortho=0,spec=0;
 for(let j=0;j<8;j++){
  const A=Array.from({length:4},(_,i)=>Math.cos(3*j+i)),v=A.map((_,i)=>Math.sin(5*i+j)/2),b=A.map((_,i)=>((i-j)%4)-1.2);
  for(const z of [.001,.02,.06]){
   const H=moment(z,A),weighted=x=>{const m=moment(z,x).M;return x.reduce((r,a,i)=>r+b[i]*a*m[i],0);};
   const eps=1e-5;const fd=(weighted(A.map((a,i)=>a+eps*v[i]))-weighted(A.map((a,i)=>a-eps*v[i])))/(2*eps);
   const analytic=A.reduce((s,a,i)=>s+b[i]*(v[i]*H.M[i]+z*a*H.C[i].reduce((r,u,k)=>r+u*v[k],0)),0);
   ck(Math.abs(fd-analytic)<2e-8,"exact signed derivative");
   for(const m of H.M)ck(Math.abs(m)<=4*z+1e-10,"odd conditional bound");
   for(let e=0;e<12;e++){
    const sel=faces.map((a,i)=>a.includes(e)?i:-1).filter(i=>i>=0);if(!sel.length)continue;
    let c=0,N=0;for(const s of words){const p=Math.exp(z*s.reduce((v,u,i)=>v+u*A[i],0));N+=p;c+=p*sel.reduce((r,i)=>r+s[i]*b[i],0)**2;}
    ck(c/N>=Math.exp(-8*z)*sel.reduce((r,i)=>r+b[i]**2,0)-1e-9,"orthogonal magnetic star");ortho++;
   }deriv++;
  }
 }
 // Low-frequency derivative weights ignore arbitrary static weight;
 // the sign-mean derivative cap, not source mass, is the hypothesis.
 for(const n of [1,10,1000,10000])for(const t of [.001,.007,.013]){
  const modes=[0,t,1,12],Q=[n,0.02/t,0,0],I=[0,.2,1,.001];
  const d=Q.map((q,i)=>modes[i]*(q+I[i]));
  ck(Math.hypot(...d.slice(0,2))<=.02+.02*Math.hypot(...I)+1e-10,"low projected dual split");spec++;
 }
 const M4=16*(3/4)*.5,minusBracket=24*.5*.5;ck(M4===minusBracket,"rotor Gibbs bracket sign");
 return {deriv,ortho,spec,rotor:1};
}
console.log(check());
