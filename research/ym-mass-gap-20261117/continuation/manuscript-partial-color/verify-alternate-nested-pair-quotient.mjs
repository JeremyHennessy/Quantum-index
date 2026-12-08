// Exact bracket and support checks for a nested collision at pairs 04 and 15.
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,k)=>(a[k]??0n)+(b[k]??0n));
const sub=(a,b)=>add(a,b.map(x=>-x));
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const prod=(...a)=>a.reduce(mul);
const ord=a=>{const n=a.findIndex(x=>x!==0n);return n<0?Infinity:n;};
const lead=(a,k)=>a[k]??0n;
function ck(z,m){if(!z)throw Error(m);}
const eq=(a,b)=>ord(sub(a,b))===Infinity;
let chart=0,residue=0,brackets=0,checks=0;
const cl=new Set([0,1,4,5]);
const deep=new Set(["04","15"]);
function order(s){return deep.has(s)?3:cl.has(+s[0])===cl.has(+s[1])?2:0;}
for(let a=-6n;a<=6n;a++)for(let b=-6n;b<=6n;b++)for(let z=-6n;z<=6n;z++){
  if(!a||!b||!z)continue;
  function rows(alpha,beta,gamma){
    const t=[[7n,0n,1n,alpha],[7n,0n,4n,beta],[2n,0n,gamma],[2n],[7n,0n,1n],[7n,0n,4n]];
    const l=(i,j)=>sub(t[i],t[j]);
    const ud=mul(l(1,3),l(0,2));
    const un=mul(l(0,1),l(2,3));
    const wn=mul(l(3,4),l(1,5)),wd=mul(l(4,5),l(1,3));
    const en=sub(prod(l(0,1),l(2,5),l(3,4)),prod(l(1,2),l(0,3),l(4,5)));
    const ed=prod(l(0,2),l(4,5),l(1,3));
    ck(eq(sub(ud,mul(l(1,2),l(0,3))),un),"Plucker U");
    return {l,un,ud,wn,wd,en,ed};
  }
  const g=rows(a,b,z), h=rows(a+1n,b,z), i=rows(a,0n,z);
  ck(ord(g.un)-ord(g.ud)===4 && lead(g.un,4)*25n===lead(g.ud,0)*(-3n)*z,"U");
  ck(ord(g.wn)-ord(g.wd)===1 && lead(g.wn,3)*3n===lead(g.wd,2)*b,"W");
  ck(ord(g.en)>=3 && ord(g.ed)===2,"E order");
  ck(lead(h.en,3)*lead(g.ed,2)*(-3n)-lead(g.en,3)*lead(h.ed,2)*(-3n)===lead(g.ed,2)*lead(h.ed,2),"free E");
  const f=i.l;
  ck(eq(mul(i.en,prod(f(0,2),f(4,1))),mul(i.ed,prod(f(1,2),f(0,4)))),"E at vanishing W");
  chart+=3;residue+=2;
  for(let l=0;l<6;l++)for(let r=l+1;r<6;r++){ck(ord(g.l(l,r))===order(""+l+r),"degenerate bracket orders");brackets++;}
}
for(const q of [10,20,40,80,160]){
  const m=20*q,h=q/10;
  const base={"01":4*m-q-h,"04":h,"12":3*m,"14":h,"24":m-q,"34":11*m-h,"35":4*m-q+h,"45":20*m+q-h,"02":28*m+q,"13":17*m+q,"15":8*m};
  ck(Object.entries(base).reduce((sum,[s,p])=>sum+p*order(s),0)===72*m+h,"base order");
  ck(73*m+4*q+10*h<84*m && 84*m<88*m,"strict floors");
  for(const d of [-m,-m+1,0,m-1,m])for(const t of [0,h])for(const j of [0,h])
  for(let a=0;a<=q;a++)for(let c=0;c<=q-a;c++){
    const u=17*m+q-d-a,v=8*m+d-c;
    const ext=5*t+4*j+(h-t)+(2*h-t-j);
    ck(8*m+d-c>=7*m-q,"lower W floor");
    ck((8*m+d-c)+4*(a+c)+ext<=9*m+4*q+9*h,"lower weighted cap");
    ck(u>=16*m && v>=7*m-q && 8*m+d-v>=0,"reduced upper powers");
    const wdeg=(8*m+d-v)+(v-(7*m-q))+t+(h-t);
    ck(wdeg<=2*m+q+h && wdeg<7*m-q,"upper W stays below lower floor");
    ck((8*m+d-v)+4*(v-(7*m-q))+4*(u-16*m)+ext<=8*m+8*q+9*h,"upper weighted cap");
    checks+=5;
  }
}
console.log(JSON.stringify({chart,residue,brackets,checks}));
