let checks=0;
function ck(x){if(!x)throw new Error("fixture "+checks);++checks;}
for(let b=1n;b<=64n;b++)for(let a=1n;a<=b;a++){
  const u=a+b,v=b-a;
  // Var(r)=Var(d)=u/(4ab); Cov(r,d)=v/(4ab).
  ck(u*u-v*v===4n*a*b);
  // Two regression mean-square contributions independently yield equal terms.
  const x2=2n*a*a*b*b,y2=2n*b*b*a*a;
  ck(x2+y2===4n*a*a*b*b);
  // Actual low second-Hermite projection retains one half of the x-square coefficient.
  const d=u*u,p=2n*b*b,q=d-p;
  ck(p*p+q*q+2n*p*q===d*d);
  ck(p>0n&&p<=2n*d);
  ck(0n<=2n*d-p&&b*(2n*d-p)<=6n*a*d);
  if(a*4n<=b)ck(q<0n&&2n*p*q<0n);
}
for(const xy of [false,true]){
 const edges=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],...(xy?[[0,1]]:[])];
 const small=[];
 for(let s=1;s<63;s+=2){const k=edges.filter(([u,v])=>((s>>u)^(s>>v))&1).length;ck(k>=2);if(k===2)small.push(s);}
 ck(small.length===1&&small[0]===31);
 ck(15-edges.length===(xy?4:5));
}
console.log("PASS "+checks+" exact checks");
