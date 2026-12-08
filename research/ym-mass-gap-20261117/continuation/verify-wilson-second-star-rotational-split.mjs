// Exact arithmetic; the fourth-order cubature consists of the signed coordinate
// axes with total mass 1/3 and the 16 sign vertices (coordinates +-1/2) with mass 2/3.
const I=[0,1,2,3];
let checks=0;
const ok=x=>{if(!x)throw Error("assertion "+checks);checks++};
const dot=(a,b)=>a.reduce((s,y,i)=>s+y*b[i],0);
const sg=Array.from({length:16},(_,m)=>I.map(i=>(m>>i&1)?1:-1));
const ax=I.map(i=>I.map(j=>+(i===j)));
for(const i of I)for(const j of I)for(const k of I)for(const l of I){
 const A=ax.reduce((s,v)=>s+v[i]*v[j]*v[k]*v[l],0);
 const B=sg.reduce((s,v)=>s+v[i]*v[j]*v[k]*v[l],0);
 const rhs=+(i===j&&k===l)+ +(i===k&&j===l)+ +(i===l&&j===k);
 ok(32*A+B===16*rhs);
}
const F=(a,b,c,d,e,f)=>[[0,a,b,c],[-a,0,d,e],[-b,-d,0,f],[-c,-e,-f,0]];
for(let n=0;n<15625;n++){
 let t=n,v=[];for(let i=0;i<6;i++){v.push(t%5-2);t=Math.floor(t/5)}
 const A=F(...v), M=A.map(r=>A.map(s=>dot(r,s))), q=dot(v,v),p=v[0]*v[5]-v[1]*v[4]+v[2]*v[3];
 const tr=I.reduce((s,i)=>s+M[i][i],0), tr2=M.reduce((s,r)=>s+dot(r,r),0);
 ok(tr===2*q);ok(tr2===2*(q*q-2*p*p));
 // 96 times expected square of one diagonal, directly from cubature.
 const n96=8*ax.reduce((s,r)=>s+dot(r,M.map(a=>dot(a,r)))**2,0)
           +sg.reduce((s,r)=>s+dot(r,M.map(a=>dot(a,r)))**2,0)/4;
 ok(n96===4*(tr*tr+2*tr2));ok(n96===32*(q*q-p*p));
}
// semicircle moment recurrence m_(2k)/m_(2k-2)=(2k-1)/(2k+2)
ok(1/4===0.25);ok((1/4)*(3/6)===1/8);ok((1/8-1/16)/16===1/256);
console.log(checks+" exact assertions");
