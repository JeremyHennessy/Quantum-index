// Exact geometry and rational scalar perturbation checks. Finite lattices use side >=6.
let checks=0, adjacent=0;
const ok=x=>{if(!x)throw Error("assertion "+checks);checks++};
for(const sizes of [[6,6,6],[6,7,8],[7,6,7]]){
 const L=sizes.reduce((a,b)=>a*b,1);
 const id=p=>p[0]+sizes[0]*(p[1]+sizes[1]*p[2]);
 const P=[];
 for(let a=0;a<sizes[0];a++)for(let b=0;b<sizes[1];b++)for(let c=0;c<sizes[2];c++)
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const x=[a,b,c],y=x.slice(),z=x.slice();
  y[i]=(y[i]+1)%sizes[i];z[j]=(z[j]+1)%sizes[j];
  P.push([i*L+id(x),j*L+id(y),i*L+id(z),j*L+id(x)]);
 }
 for(let p=0;p<P.length;p++){
  ok(new Set(P[p]).size===4);
  for(let q=p+1;q<P.length;q++){
   const cross=P[p].filter(e=>P[q].includes(e)).length;
   ok(cross<=1); if(cross)++adjacent;
  }
 }
}
const add=(x,y)=>[x[0]*y[1]+y[0]*x[1],x[1]*y[1]];
const scale=(x,a,b=1n)=>[a*x[0],b*x[1]];
const pow=(x,k)=>[x[0]**BigInt(k),x[1]**BigInt(k)];
const mul=(x,y)=>[x[0]*y[0],x[1]*y[1]];
const eq=(x,y)=>x[0]*y[1]===y[0]*x[1];
const gt=(x,y)=>x[0]*y[1]>y[0]*x[1];
for(let d=3n;d<=25n;d++)for(let a=1n;a<d;a++){
 const x=[a,d],l=pow(x,4), k0=pow(x,6),k8=pow(x,8);
 const F=(k)=>{
  const L=l[0]*k[1],K=k[0]*l[1],n=l[0]*(L+K),d=2n*l[1]*(L-K);
  return d>0n?[n,d]:[-n,-d]
 };
 ok(eq(add(F([1n,1n]),F(k8)),[0n,1n]));
 for(let j=1n;j<d;j++){
  const y=[j,d];if(!gt(x,y))continue;
  const avg=scale(add([1n,1n],scale(y,3n)),1n,4n);
  if(!gt(avg,pow(x,2)))continue;
  const k2=mul(k0,y);
  const hop=add(F([1n,1n]),add(scale(F(k0),1n,4n),scale(F(k2),3n,4n)));
  ok(gt(hop,[0n,1n]));
  const threshold=mul([l[0]*l[0],l[1]*l[1]],add(mul(k0,avg),scale(k8,-1n)));
  const denom=pow(add(l,scale(k8,-1n)),2);
  ok(gt(mul(hop,denom),threshold));
 }
}
console.log(JSON.stringify({checks,adjacent}));
