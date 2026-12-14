// Numerical transfer and exact geometric controls for the layered normalized tilt.
function verify(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const ps=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)ps.push([i,j]);
 const gs=[.25,.25,.25,.25],eps=.3;
 let split=0;
 for(const P of ps){
  const G=P.reduce((a,j)=>a+gs[j],0),parts=P.map(j=>eps*gs[j]/G);
  ck(G===.5&&parts.reduce((a,b)=>a+b)===eps,"uniform two-axis fraction");
  split++;
 }
 for(let i=1;i<200;i++){
  const e=i/1000, newer=-.75*Math.log(1-2*e),old=-.5*Math.log(1-3*e);
  ck(newer<old,"split budget improvement");
  const G=.52, gam=[.12,.40],h=e/G,balanced=gam.reduce((v,g)=>v-g*Math.log(1-h),0);
  for(const t of [.08,.16,.24,.30,.40,.50,.60,.70,.80,.90]){
   const x=[t*e,(1-t)*e];if(x.some((v,i)=>v>=gam[i]))continue;
   const alt=x.reduce((v,z,j)=>v-gam[j]*Math.log(1-z/gam[j]),0);
   ck(alt>=balanced-1e-14,"perspective Jensen equality");
   split++;
  }
 }
 for(let i=0;i<100;i++){
  const z=[i+1,2*i+7,3*i+4,5*i+2],sum=z.reduce((a,b)=>a+b);
  ck(Math.min(...ps.map(([a,b])=>(z[a]+z[b])/sum))<=.5+1e-15,"all-plane cutoff max-min");
 }
 // Entrywise strictly positive PD matrices can defeat substitution into a nonstationary trace.
 const mm=(A,B)=>A.map(r=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
 const tr=A=>A.reduce((s,r,i)=>s+r[i],0),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
 const T=[[3,1],[1,3]],S=[[2.5,1.5],[1.5,2.5]],C=[[41,20],[20,11]],D=[[11,20],[20,41]];
 const excess=tr(mm(mm(S,C),D))-tr(mm(mm(T,C),D));
 ck(excess===189,"finite heterogeneous trace obstruction");
 // Nonconstant transverse kinetic link strengths and unmarked spatial multiplication.
 // Independent path sum and matrix product use the same explicit 4-state periodic model.
 const positive=(b,x,y)=>x===y?.5:.5*Math.exp(-2*b);
 const ref=(b,c,m)=>Array.from({length:4},(_,x)=>Array.from({length:4},(_,y)=>
  m[x]*m[y]*positive(b,x&1,y&1)*positive(c,x>>1,y>>1)));
 const cycle=A=>tr(A.reduce((p,q)=>mm(p,q),id(4)));
 function pathsum(A){
   let z=0, seq=Array(A.length).fill(0);
   function visit(i){
    if(i===A.length){let wt=1;for(let j=0;j<i;j++)wt*=A[j][seq[j]][seq[(j+1)%i]];z+=wt;return}
    for(let x=0;x<4;x++){seq[i]=x;visit(i+1)}
   }visit(0);return z;
 }
 const l0=b=>(1+Math.exp(-2*b))/2;
 let examples=0;
 for(let k=0;k<45;k++){
  const b=1.1+(k%6)/5,c=.4+(k%9)/8,m=[1,.6+(k%5)/8,.5+(k%3)/7,.8];
  const t=ref(b,c,m),n=2+k%5,base=Array(n).fill(t),W=[];let bound=1;
  for(let j=0;j<n;j++){
   const a=b*(1-(k+j)%7/16),d=c*(1-(2*k+j)%6/14);
   W.push(ref(a,d,m));bound*=l0(a)/l0(b)*l0(d)/l0(c);
  }
  const z=cycle(base),w=cycle(W);ck(Math.abs(z-pathsum(base))<1e-12&&Math.abs(w-pathsum(W))<1e-12,"exact periodic path identity");
  ck(w/z<=bound+1e-10,"original partition ratio");examples++;
 }
 // For compact U(1), the proposed dimension-over-two exponent fails at b=1.
 let I0=1,t=1,I1=.5;
 for(let k=1;k<=20;k++){t/=4*k*k;I0+=t;I1+=t/(2*(k+1))}
 ck(1-I1/I0>.5,"U(1) comparison cannot use sharp SU(2) scaling");
 return {status:"PASS",split,examples,exactNonstationaryExcess:excess,u1ActionMean:1-I1/I0};
}

console.log(JSON.stringify(verify()));
