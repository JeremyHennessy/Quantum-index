// Exact rational spherical moments, soft convolution constants and rectangle contacts.
let c=0;const ck=x=>{if(!x)throw Error("check "+c);c++;};
const fix=(a,b=1n)=>[a,b];const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
const df=(k)=>{let a=1n;for(let i=BigInt(k);i>0n;i-=2n)a*=i;return a;};
const fac=(k)=>{let a=1n;for(let i=1n;i<=BigInt(k);i++)a*=i;return a;};
const M=(a,b,c)=>fix(df(2*a-1)*df(2*b-1)*df(2*c-1),df(2*(a+b+c)+1));
for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let d=0;d<8;d++)ck(eq(M(a,b,d),add(add(M(a+1,b,d),M(a,b+1,d)),M(a,b,d+1))));
ck(eq(M(2,0,0),fix(1n,5n)));ck(eq(M(1,1,0),fix(1n,15n)));
const linear=mul(add(M(2,0,0),M(1,1,0)),fix(1n,4n)); // coefficient in units 1/pi²
ck(eq(linear,fix(1n,15n)));
const beta=fix(fac(5)*fac(5),fac(11)),quad=mul(mul(linear,linear),mul(beta,fix(1n,2n)));
ck(eq(quad,fix(1n,1247400n)));ck(eq(mul(quad,fix(fac(11))),fix(32n)));
ck(eq(mul(linear,fix(fac(5))),fix(8n)));
const dirs=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>j===(i>>1)?(i%2?-1:1):0));
const plus=(a,b)=>a.map((x,i)=>x+b[i]),v=x=>x.join(',');
const pla=(a,i,j)=>[a,plus(a,dirs[i]),plus(plus(a,dirs[i]),dirs[j]),plus(a,dirs[j])].map(v).sort().join(';');
for(const o of [[0,0,0,0],[2,4,-3,7],[-1,-2,-3,-4]])for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
 const x=2*i,y=2*j,six=dirs.map((_,k)=>k).filter(k=>(k>>1)!==j).map(k=>pla(o,y,k));
 const p=pla(o,y,x),q=pla(plus(o,dirs[x]),y,x);
 ck(new Set(six).size===6);ck(six.includes(p)&&!six.includes(q));
 for(let t=2;t<9;t++){
 const z=plus(o,[0,0,0,t]), pp=pla(z,y,x),qq=pla(plus(z,dirs[x]),y,x);
 ck(!six.includes(pp)&&!six.includes(qq));ck(six.every(face=>!dirs.map((_,k)=>k).filter(k=>(k>>1)!==j).map(k=>pla(z,y,k)).includes(face)));
 }
}
console.log(c+" exact assertions passed");