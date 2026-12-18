import assert from "node:assert/strict";
let checks=0;
const ck=x=>{assert(x);checks++;};
const exps=[.25,.75,1],TS=[.02,.25,1,2],n=24,kappa=1.2;
const H=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?.027*i*(i+2):Math.abs(i-j)===1?kappa*(.24+.02*(i+j)%1):0));
const rowBound=M=>Math.max(...M.map(r=>r.reduce((a,b)=>a+Math.abs(b),0)));
const mult=(M,v)=>M.map(r=>r.reduce((x,a,i)=>x+a*v[i],0)),sum=(a,b)=>a.map((x,i)=>x+b[i]);
const mul=(a,v)=>v.map(x=>a*x),z=()=>Array(n).fill(0),norm=(a,b)=>Math.hypot(...a,...b);
function evolve(M,t,u){
 const segments=Math.ceil(Math.abs(t)*rowBound(M)*3)+1,d=t/segments;
 let re=u.slice(),im=z();
 for(let s=0;s<segments;s++){
  let r=re.slice(),i=im.slice();
  for(let k=1;k<=18;k++){
   const R=mul(d/k,mult(M,i)),I=mul(-d/k,mult(M,r));r=R;i=I;re=sum(re,r);im=sum(im,i);
  }
 }
 return [re,im];
}
for(const initial of [0,2,4,6])for(const q of [8,10,12,15,17]){
 const v=z();v[initial]=1;
 const both=H.map((row,i)=>row.map((x,j)=>(i<=q)===(j<=q)?x:0));
 for(let i=0;i<q;i++) for(let j=0;j<n;j++)ck(both[j][i]===H[j][i]);
 const cut=H.map((row,i)=>row.map((x,j)=>i<=q&&j<=q?x:0));
 for(const t of TS){
  const [re,im]=evolve(H,t,v),[cr,ci]=evolve(cut,t,v),dif=norm(sum(re,mul(-1,cr)),sum(im,mul(-1,ci)));
  ck(Math.abs(norm(re,im)-1)<4e-12);
  for(const s of exps){
   const c=2*rowBound(H.map((row,i)=>row.map((x,j)=>i===j?0:x)))*Math.sinh(s);
   ck(norm(re.slice(q),im.slice(q))<Math.exp(-s*(q-initial)+c*t)+1e-12);
   ck(dif<rowBound(H.map((row,i)=>row.map((x,j)=>x-both[i][j])))*t*Math.exp(-s*(q-initial)+c*t)+1e-12);
  }
 }
}
for(let J=1;J<100;J++)for(let l=0;l<125;l++){
 const rhs=(l*(l+2))/((J+1)*(J+3));
 ck((l>J?1:0)<=rhs);
}
console.log(JSON.stringify({checks,scope:"tridiagonal real-time leakage, exact protected margin and Casimir union bound; toy fixture only"}));
