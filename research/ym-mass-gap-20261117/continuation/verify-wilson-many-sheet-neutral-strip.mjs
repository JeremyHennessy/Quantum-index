import assert from "node:assert/strict";
const units=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const key=q=>q.join(","), ind=new Map(units.map((q,i)=>[key(q),i]));
const Q=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const prod=units.map(a=>units.map(b=>ind.get(key(Q(a,b))))), P=Array.from({length:64},(_,k)=>[k>>3,k&7]);
const idx=(a,b)=>8*a+b;
const pulse=(A,C,t)=>{let raw=units.map(q=>Math.exp(t*(q[0]-1))),z=raw.reduce((a,b)=>a+b,0)/8;
return P.map(([B,D])=>raw[prod[prod[prod[A][B]][C]][D]]/(64*z));};
const Qp=(a,b,u)=>1+(a===b?u:-u/7);
const transfer=(w,u)=>P.map(([b,d])=>P.reduce((s,[B,D],p)=>s+w[p]*Qp(B,b,u)*Qp(D,d,u),0));
const norm=(w,m)=>w.reduce((s,x,i)=>s+x*m[i],0);
let steps=0, triples=0;
for(let seed=0;seed<30;seed++){
  const U=(i)=>((seed*23+i*17)%33)/1024, M=(i)=>pulse((5*i+seed)%8,(i*i+3*seed)%8,((i+1)*(seed+2))%35);
  let prev=M(0),err=0,log=0,agg=0;
  for(let i=1;i<=80;i++){
    const u=U(i),eta=u*u+(2*u+u*u)*err,d=transfer(prev,u),m=M(i),z=norm(d,m);
    assert.ok(Math.max(...d.map(x=>Math.abs(x-1)))<=eta+1e-14);
    const next=Math.max(...d.map(x=>Math.abs(x/z-1)));
    assert.ok(next<=4*u*u+err/2+1e-14);
    err=next;prev=m.map((w,j)=>w*d[j]/z);log+=Math.log(z);agg+=u*u;
    assert.ok(Math.abs(log)<=8*agg+1e-13);steps++;
  }
  const m=M(1),u=U(1),v=U(2),left=transfer(M(0),u),right=transfer(M(2),v);
  const a=norm(left,m),b=norm(right,m),c=norm(left.map((x,j)=>x*right[j]),m);
  assert.ok(Math.abs(c-a-b+1)<=u*u*v*v+1e-14);triples++;
}
console.log({steps,triples});
