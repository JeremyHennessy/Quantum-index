// Exact arithmetic checks for the nested four-plus-two collision. Run: node <this file>.
// Polynomial order checks do not substitute for algebraic independence in the proof.
const A=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,k)=>(a[k]??0n)+(b[k]??0n));
const D=(a,b)=>A(a,b.map(x=>-x));
const M=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const ord=a=>{const n=a.findIndex(x=>x!==0n);return n<0?Infinity:n;};
function check(cond,msg){if(!cond)throw Error(msg);}
const eq=(a,b)=>ord(D(a,b))===Infinity;
let charts=0, identities=0, independentValues=0, brackets=0, supports=0, base=0;
for(let ca=-5n;ca<=5n;ca++) for(let x=-5n;x<=5n;x++) for(let y=-5n;y<=5n;y++){
  if(!ca||!x||!y)continue;
  const t=[[7n,0n,1n,x],[7n,0n,4n,y],[2n,0n,ca,2n],[2n,0n,0n,4n],[7n,0n,4n,0n],[7n,0n,1n,0n]];
  const b=(i,j)=>D(t[i],t[j]);
  const prod=(i,j,k,l)=>M(b(i,j),b(k,l));
  const un=prod(0,1,2,3),ud=prod(1,3,0,2), yn=prod(1,2,0,5),yd=prod(1,5,0,2), ln=prod(1,4,3,5),ld=prod(4,5,1,3), wn=prod(3,4,1,5);
  check(eq(D(ud,prod(1,2,0,3)),un),"U");
  check(eq(A(ld,wn),ln),"L");
  identities+=2;
  for(const [n,d,v,num,den] of [[un,ud,4,-3n*ca,25n],[yn,yd,1,x,3n],[ln,ld,1,-y,3n]]){
    const i=ord(n),j=ord(d);check(i-j===v && n[i]*den===d[j]*num,"order / residue");charts++;
  }
  const a=new Set([0,1,4,5]);const high=new Set(["05","14"]);
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
    const o=high.has(""+i+j)?3:a.has(i)===a.has(j)?2:0;
    check(ord(b(i,j))===o,"bracket valuation");brackets++;
  }
  check(ord(wn)===ord(ld) && wn[ord(wn)]===-ld[ord(ld)],"W limit");
  independentValues++;
}
for(const q of [10,20,40,80,160,320]){
  const m=20*q,h=q/10, fixed=(64*m+h), hi=(19*m+4*q+13*h);
  const clusters=new Set([0,1,4,5]);
  function o(s){return s==="05"||s==="14"?3:clusters.has(+s[0])===clusters.has(+s[1])?2:0;}
  const baseGraph={"01":4*m-q-h,"04":h,"12":3*m,"14":h,"24":m-q,"34":11*m-h,"35":4*m-q+h,"45":20*m+q-h,"02":28*m+q,"13":17*m+q,"15":8*m};
  check(Object.entries(baseGraph).reduce((sum,[s,e])=>sum+o(s)*e,0)===fixed,"base");
  check(64*m+hi<84*m && 84*m<88*m && 88*m<176*m,"margins");base++;
  for(const d of [-m,-m+1,-Math.floor(m/2),0,Math.floor(m/2),m-1,m])
  for(const t of [0,Math.floor(h/2),h])for(const j of [0,Math.floor(h/2),h])
  for(let a=0;a<=q;a++)for(let b=0;b<=q-a;b++){
    const u=17*m+q-d-a,v=8*m+d-b;
    check(0<=a && 0<=b && a+b<=q,"lower support");
    check(16*m<=u && 7*m-q<=v && u<=18*m+q && v<=9*m,"upper support");
    check(4*(2*h+a)+(2*h+b)+(2*m+3*h)<=2*m+5*q+13*h,"lower cap");
    check(4*(2*h+u-16*m)+(2*h+v-(7*m-q))+(2*m+3*h)+(7*m-q)<=hi,"upper cap");
    check(q+2*h<7*m-q,"separated Y support");supports++;
  }
}
console.log(JSON.stringify({charts,identities,independentValues,brackets,supports,base}));
