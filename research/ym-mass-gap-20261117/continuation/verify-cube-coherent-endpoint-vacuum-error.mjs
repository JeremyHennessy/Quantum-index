let checks=0;
const G=(n,d=1n)=>{if(d<0n){n=-n;d=-d}let a=n<0n?-n:n,b=d;while(b){let k=a%b;a=b;b=k}return [n/a,d/a]};
const z=G(0n),o=G(1n),two=G(2n),four=G(4n);
const a=(x,y)=>G(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),m=(x,y)=>G(x[0]*y[0],x[1]*y[1]),s=(x,y)=>a(x,[-y[0],y[1]]),d=(x,y)=>G(x[0]*y[1],x[1]*y[0]),p=(x,k)=>k>=0?G(x[0]**BigInt(k),x[1]**BigInt(k)):d(o,p(x,-k));
function eq(x,y){checks++;if(x[0]!==y[0]||x[1]!==y[1])throw Error(x+" vs "+y)}
const sq=x=>m(x,x),sum=xs=>xs.reduce(a,z);
for(let q=3;q<=13;q++)for(let u=1;u<q;u++){
 const r=G(BigInt(u),BigInt(q)),v=d(r,s(o,sq(r)));
 for(let L=5;L<=17;L++){
  const k=i=>d(s(p(r,i),p(r,2*L-i)),s(o,p(r,2*L)));
  eq(k(0),o);eq(k(L),z);
  for(let i=1;i<L;i++){
   eq(m(a(o,sq(r)),k(i)),m(r,a(k(i-1),k(i+1))));
   eq(s(k(i),k(i+1)),d(m(s(o,r),a(p(r,i),p(r,2*L-i-1))),s(o,p(r,2*L))));
   for(let j=i+1;j<L;j++){
    const C=m(v,s(p(r,j-i),d(sum([p(r,i+j),p(r,2*L-i-j),m(G(-1n),p(r,2*L+i-j)),m(G(-1n),p(r,2*L+j-i))]),s(o,p(r,2*L)))));
    const mu=k(i),nu=k(j);
    // Independently expand each shifted square in a centered bivariate normal.
    const cm=m(G(3n,8n),m(mu,nu)); // Bernoulli(3/8) coherent shared end
    const bvar=m(G(15n,64n),sq(m(mu,nu)));
    const gauss=m(two,sq(C));
    const mixed=sum([m(G(5n,8n),gauss),m(G(3n,8n),a(gauss,m(four,m(C,m(mu,nu))))),bvar]);
    eq(mixed,sum([gauss,m(four,m(C,cm)),bvar]));
   }
  }
 }
}
console.log(checks+" exact rational checks");
