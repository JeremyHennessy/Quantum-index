function verify(){
let n=0;const ck=b=>{if(!b)throw Error("check "+n);n++};
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0)));
const com=(a,b)=>{let c=mul(a,b),d=mul(b,a);return c.map((r,i)=>r.map((x,j)=>x-d[i][j]));};
const lv=[0,1,1,2,2,2,3,4];
for(let t=1;t<=144;t++){
 const make=(s,diag)=>lv.map((x,i)=>lv.map((y,j)=>!diag||x===y?(Math.min(i,j)*7+Math.max(i,j)*11+s*t)%21-10:0));
 const K=lv.map((x,i)=>lv.map((_,j)=>i===j?x:0));
 const D=make(2,true),J=make(3,true),R=make(5,false),H=K.map((r,i)=>r.map((v,j)=>v+D[i][j]+R[i][j]));
 const first=com(D,com(H,D)),rem=com(D,com(R,D)),jd=com(J,com(D,J)),jr=com(J,com(R,J));
 for(let i=0;i<lv.length;i++)for(let j=0;j<lv.length;j++){
  ck(first[i][j]===rem[i][j]);ck(lv[i]===lv[j]||jd[i][j]===0);
 }
 ck(rem[0][0]===0 && jr[0][0]===0 && jd[0].every(x=>x===0));
}
for(let a=100;a<=250;a++){
 // eta = g^(a/100), thermal period large enough for k=O(g^12).
 for(let e of [1400-a,1700-a,1600-a,1500-3*a,500+a])
  ck(e>=500+a);
}
ck(1500-3*251<500+251); // why the unchanged error sets the next boundary
return n;}
console.log(verify()+" fixture assertions passed");
