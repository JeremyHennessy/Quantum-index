// node verify-paper-ii-b2-four-active-residue-rank-loss-2026-12-19.mjs
const E=new Set(["01","02","03","04","05","12","13","14","15","23","24"]);
const e=(a,b)=>[Math.min(a,b),Math.max(a,b)].join("");
const ok=(t,label)=>{if(!t)throw Error(label)};
let checks=0,eligible=0;
for(let mask=0;mask<64;mask++){
 const S=Array.from({length:6},(_,i)=>i).filter(i=>(mask>>i)&1); if(S.length!==4)continue;
 const [a,b,c,d]=S,M=[[[a,b],[c,d]],[[a,c],[b,d]],[[a,d],[b,c]]];
 const m=M.map(h=>h.map(([a,b])=>e(a,b))), loc=m.map(h=>h.find(x=>E.has(x)));
 if(!loc.every(Boolean)){ok(S.join("")==="2345","only ineligible quartet");checks++;continue;}
 eligible++;
 const poly=new Array(64).fill(0);
 M.forEach((h,i)=>{for(let bits=0;bits<4;bits++){
    let word=0,sign=i===1?-1:1;
    h.forEach(([a,b],j)=>{const k=(bits>>j)&1;word|=1<<(k?a:b);if(k)sign=-sign;});
    poly[word]+=sign;
 }});
 ok(poly.every(c=>c===0),"Pluecker identity over integers");checks++;
 for(const h of m) {
  const matchingEdges=new Set(h);
  const available=[...E].filter(x=>x.split("").every(j=>S.includes(Number(j))));
  for(let i=0;i<available.length;i++)for(let j=i+1;j<available.length;j++){
    const x=available[i],y=available[j];if(new Set([...x,...y]).size!==4)continue;
    ok(Number(matchingEdges.has(x))-Number(matchingEdges.has(y))===0,"matching detector kills every pair");checks++;
  }
  ok(loc.filter(x=>matchingEdges.has(x)).length===1,"matching detector sees its selected pivot");checks++;
 }
}
ok(eligible===14,"eligible quartets");checks++;
const cases=[];
const choose=(n,j)=>{let x=1n;for(let i=1;i<=j;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;};
for(const p of [2,3,5,7,11,13,17,19,23,29,31])
 for(let m=p;m<=128;m*=p){
  if(m<7)continue;
  const q=Math.floor(m/7),n=m+q,D=((q+1)**3+q+1)/2;
  ok(Math.floor(n/8)===q && 2*q<m,"literal cut degree");checks++;
  let last=-1;
  for(let l=0;l<q;l++){
   const k=m-q+l;let top=-1, coeff;
   for(let j=0;j<=k;j++){
    const ab=k-j,s=2*q-l+j;
    if(ab>=m||s>=m)continue;
    const a=choose(k,j)%BigInt(p);
    if(a!==0n && ab>top){top=ab;coeff=a;}
    ok(ab+s===n,"homogeneous inactive degree");checks++;
   }
   ok(top===k && coeff===1n && top>last,"unit triangular pivot after truncation");checks++;last=top;
  }
  if(q<=3){ok(14*q-D===[0,9,13,8][q],"exact positive lower rank attribution");checks++;cases.push([p,m,q,14*q-D]);}
 }
console.log({checks,cases});
