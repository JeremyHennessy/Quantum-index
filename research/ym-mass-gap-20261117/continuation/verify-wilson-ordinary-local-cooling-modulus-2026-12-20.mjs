import assert from 'node:assert/strict';
let checks=0;
const ok=x=>{assert.ok(x);checks++;};
const h=(x,m)=>x*(Math.sin(x/(4*m))/(x/(4*m)))**(2*m);
// Direct discrete spatial shell sum, without absolute-volume assumptions.
for(const klog of [1,3,9,24]) for(const T of [0,.25,1,5,30])
for(const L of [1,2,4,8,16]) for(const tail of [false,true]){
  const A=1+klog+T,D=Math.ceil(8*(A+(tail?L:0))),cap=tail?Math.exp(-L):(1+L)**2;
  let sum=0,out=0;
  for(let d=0;d<3*D+90;d++){
    const n=d===0?1:4*d*d+2; // Z^3 l1 sphere
    const v=Math.min(cap,Math.exp(Math.min(700,4*klog+T-d)));
    sum+=n*v;
    if(d>D)out+=n*v;
    ok(v<=cap);
  }
  ok(sum<=8*cap*(1+D)**3);
  ok(out<=cap*Math.exp(-D/4));
}
for(const A of [1,3,5,24,1000,1e7]) for(const q of [0,.1,1,2,8,16,32,60,90,150]){
  const delta=Math.exp(-q),L=12*(1+q), cap=(1+L)**2*A**3*delta;
  const tail=Math.exp(-L)*(A+L)**3;
  ok(tail<=A**3*delta);
  ok(cap+tail<=170*A**3*delta*(1+q)**2);
}
for(const m of [4,5,8,12])for(let s=-29;s<=25;s+=.1){
  const w=2**s;
  let sum=0;
  for(let j=0;j<=150;j++){
    const r=2**(-j);
    sum+=(w/r)**5*h(w/r,m); // w^5 times the dyadic detector
  }
  ok(sum>=0&&sum<1e10);
  if(w<=2)ok(sum>=Math.cos(.5)**2);
}
// Finite Gibbs/vacuum trace discrepancy and spectral bilinear test.
// Operator phases for [A(t),B] evaluated independently of the diagonal formula.
for(const beta of [.2,.5,1,2,8])for(const gap of [.001,.025,.2,1])for(let t=-10;t<=10;t+=.25){
  const E=[0,gap,1+gap,2],p=E.map(e=>Math.exp(-beta*e)),Z=p.reduce((a,q)=>a+q,0);p.forEach((q,i)=>p[i]=q/Z);
  const dr=p.map((q,i)=>q-Number(i===0));
  const a=[[0,.2,.35,.55],[.2,.1,.4,.7],[.35,.4,.9,.6],[.55,.7,.6,.3]];
  const b=[[0,-.8,.7,.2],[-.8,.1,.3,.1],[.7,.3,.2,-.6],[.2,.1,-.6,.2]];
  let spectral=0,rows=0,bound=0;
  for(let i=0;i<4;i++){
    let row=0,rowabs=0;
    for(let j=0;j<4;j++){
      row+=a[i][j]*b[j][i]*Math.sin(t*(E[i]-E[j]));
      rowabs+=Math.abs(a[i][j]*b[j][i]);
      if(i<j)spectral+=(dr[i]-dr[j])*a[i][j]*b[j][i]*Math.sin(t*(E[i]-E[j]));
    }
    rows+=dr[i]*row;bound=Math.max(bound,rowabs);
  }
  ok(Math.abs(rows-spectral)<1e-14);
  ok(Math.abs(rows)<=bound*dr.reduce((t,x)=>t+Math.abs(x),0)+1e-14);
}
console.log(JSON.stringify({checks}));
