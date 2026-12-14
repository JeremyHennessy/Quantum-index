function verify(){
 const ck=(c,m)=>{if(!c)throw Error(m)};let share=0,rows=0,press=0;
 const dot=(x,y)=>x.reduce((a,b,i)=>a+b*y[i],0);
 for(const L of [4,8,12]){
  const N=L**3,idx=(x,y,z)=>(x%L)+L*((y%L)+L*(z%L));
  for(let t=0;t<16;t++){
   const f=Array.from({length:N},(_,i)=>(i*i*13+t*i*17+5)%79-39);
   let sum=0,grad=0;
   for(let z=0;z<L;z++)for(let y=0;y<L;y++)for(let x=0;x<L;x++)for(const j of [idx(x+1,y,z),idx(x,y+1,z),idx(x,y,z+1)]){
    const i=idx(x,y,z);sum+=(f[i]+f[j])**2;grad+=(f[i]-f[j])**2;
   }
   ck(sum===12*dot(f,f)-grad,"cube overlap exact");
   share++;
  }
 }
 // Positive circulant reflection-form tail plus synthetic angular contact.
 for(const L of [20,40,64])for(const beta of [.15,.73,.95])for(const m of [0,2,4]){
  const C=Array.from({length:L},(_,d)=>beta**d+beta**(L-d)+(d===0?1:0));
  const A=Array.from({length:L},(_,d)=>(d<2||d>=L-1?0.25:0));
  const K=C.map((u,i)=>u-A[i]), near=Math.min(2*m+1,L/2-1);
  const radMass=K.reduce((s,x)=>s+x,0);
  const farAng=A.reduce((s,x,i)=>s+((i>near&&i<L-near)?Math.abs(x):0),0);
  for(let d=near+1;d<=L/2;d++){
   ck(Math.abs(K[d])<= (radMass+(2*near+1)*K[0]+farAng)/(d-near)+Math.abs(A[d])+1e-12,"separated row budget");
   rows++;
  }
 }
 for(const N of [1,3,10,32,109])for(const w0 of [0,.03,.2])for(const w of [.01,.13,.3]){
   const f=x=>Math.tanh(N*(x-w0)),val=2*(f(w)-f(0));let r=0;const k=2048;
   for(let i=0;i<k;i++){const x=(i+.5)*w/k;r+=2*N/Math.cosh(N*(x-w0))**2*w/k;}
   ck(Math.abs(val-r)<0.0001,"inverse-coupling pressure identity");press++;
 }
 return {share,rows,press};
}
console.log(verify());
