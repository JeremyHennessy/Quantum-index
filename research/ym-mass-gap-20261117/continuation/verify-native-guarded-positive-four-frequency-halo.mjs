const run=()=>{
let exact=0,numerical=0;const ok=x=>{if(!x)throw Error("exact "+exact);exact++};
const L=5,B=[[3n,1n],[2n,4n]],a=[2n,5n],b=[3n,7n],K=[1,2,3];
const paths=Array.from({length:1<<L},(_,v)=>Array.from({length:L},(_,j)=>(v>>j)&1));
const mark=x=>BigInt(2*x[1]-3*x[2]+x[1]*x[3]+x[2]*x[3]);
const word=(x,y,mask)=>{
 let wt=a[x[0]]*b[x[L-1]];
 for(let j=0;j<L-1;j++){const same=B[x[j]][x[j+1]]*B[y[j]][y[j+1]],cross=B[x[j]][y[j+1]]*B[y[j]][x[j+1]];
 const lo=same<cross?same:cross;wt*=(mask>>j)&1?same-lo:lo;
 }return wt;
};
let whole=0n,reached=0n,no=0n;
for(const x of paths)for(const y of paths)for(let mask=0;mask<1<<(L-1);mask++){
 const wt=word(x,y,mask),m=mark(x)-mark(y);
 const S=new Set(K);for(let k=0;k<L;k++)for(let j=0;j<L-1;j++)if((mask>>j)&1&& (S.has(j)||S.has(j+1))){S.add(j);S.add(j+1);}
 whole+=wt*m;
 if(S.has(0)||S.has(L-1)){reached+=wt*m;continue;}
 no+=wt*m;const xx=x.map((t,j)=>S.has(j)?y[j]:t),yy=y.map((t,j)=>S.has(j)?x[j]:t);
 ok(word(xx,yy,mask)===wt&&mark(xx)-mark(yy)===-m);
}
ok(no===0n&&reached===whole);
for(const M of [9,10,16,23,32,48,64,96]){
 const q=[1,2,3,4].map(l=>2*(1-Math.cos(2*Math.PI*l/M)));
 const W=q.map((t,i)=>-1/q.reduce((a,b,j)=>i===j?a:a*(t-b),1));
 let U=0;
 for(let m=0;m<M;m++){
  const n=Math.min(m,M-m);
  const d=W.reduce((z,t,k)=>z+t*Math.cos(2*Math.PI*(k+1)*m/M),0);
  if(n<3&&Math.abs(d)>5e-6)throw Error("contact");
  if(Math.abs(d)>Math.max(1,n**6))throw Error("kernel");
  U+=Math.abs(d);numerical++;
 }
 if(U>M**7)throw Error("budget");numerical++;
}
return {exact,numerical,centredNumerator:whole.toString()};
};
console.log(run());
