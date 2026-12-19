// Exact fixtures: underlying binary cochains, even weighted extras, and
// twisted positive trace. These do not sample the SU(2) continuum.
let checks=0;function ok(x){if(!x)throw Error("check "+checks);checks++}
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const W=3,H=2,N=W*H,edge=(x,y,d)=>((y%H)*W+x%W)*2+d;
const delta=z=>{let f=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 let q=(1<<edge(x,y,0))^(1<<edge(x+1,y,1))^(1<<edge(x,y+1,0))^(1<<edge(x,y,1));
 if(pc(z&q)%2)f|=1<<(y*W+x)
}return f};
const B=new Set(Array.from({length:1<<(2*N)},(_,i)=>delta(i)));ok(B.size===32);
for(let eta=0;eta<64;eta++)for(let twist=0;twist<64;twist++){
 const fiber=new Set([...B].map(b=>eta^b));const changed=new Set([...B].map(b=>eta^twist^b));
 for(const d of fiber)ok(changed.has(d^twist));
 ok(changed.has(0)===fiber.has(twist))
}
const fact=n=>{let f=1n;for(let j=2;j<=n;j++)f*=BigInt(j);return f};
for(let seed=0;seed<61;seed++)for(let m=1;m<=10;m++){
 const x=Array.from({length:m},(_,i)=>BigInt(1+((seed+7)*(i+3)**2+13*i)%29));
 const a=Array(m+1).fill(0n);a[0]=1n;for(const t of x)for(let j=m;j>0;j--)a[j]+=t*a[j-1];
 const total=x.reduce((p,t)=>p+t,0n);
 for(let j=0;j<=m;j++){
 ok(a[j]*fact(j)<=total**BigInt(j));
 if(j%2===0)ok(a[j]*(2n**BigInt(j/2))*fact(j/2)<=total**BigInt(j));
 }
}
for(let a=0n;a<12n;a++)for(let b=0n;b<12n;b++)for(let d=0n;d<=a;d++)for(let k=1n;k<6n;k++){
 // Positive 2x2 commuting transfer [[a,d],[d,a]] with flip Q, plus three 1D blocks.
 const p=(a+d)**k+(a-d)**k+3n*b**k, q=(a+d)**k-(a-d)**k+b**k;
 ok(0n<=q&&q<=p);ok(p-q===2n*((a-d)**k+b**k))
}
console.log(checks);
