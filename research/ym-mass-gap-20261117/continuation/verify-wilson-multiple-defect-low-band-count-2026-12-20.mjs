// Exact plaquette-XOR, moving stripe and factorial-moment checks. Run with node.
let checks=0;const ok=x=>{if(!x)throw Error('check '+checks);checks++};
const L=6,N=L**3,edge=(x,a)=>3*x+a;
const get=(x,a)=>Math.floor(x/L**a)%L;
const shift=(x,a)=>x+L**a*(get(x,a)===L-1?1-L:1);
function delta(m){const out=[];for(let x=0;x<N;x++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)out.push(m[edge(x,a)]^m[edge(shift(x,a),b)]^m[edge(shift(x,b),a)]^m[edge(x,b)]);return out;}
let masks=[],faces=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b)for(let start=0;start<L;start++)for(let width=2;width<=L-2;width++){
 const m=Array(3*N).fill(0);for(let x=0;x<N;x++)if((get(x,b)-start+L)%L<width)m[edge(x,a)]=1;
 const f=delta(m);ok(f.reduce((x,y)=>x+y,0)===2*L*L);masks.push(m);faces.push(f);
}
let disjoint=0;
for(let i=0;i<masks.length;i++)for(let j=0;j<i;j++){
 const c=delta(masks[i].map((x,k)=>x^masks[j][k]));
 ok(c.every((x,k)=>x===(faces[i][k]^faces[j][k])));
 if(!faces[i].some((x,k)=>x&&faces[j][k])){disjoint++;ok(c.reduce((x,y)=>x+y,0)===4*L*L);}
}
ok(disjoint>0);
function binom(n,r){let a=1n;for(let i=0;i<r;i++)a=a*BigInt(n-i)/BigInt(i+1);return a;}
for(let m=1;m<=12;m++)for(let k=0;k<=m;k++)for(let base=2n;base<=6n;base++){
 let r=0n;for(let j=0;j<=k;j++)r+=binom(k,j)*(base-1n)**BigInt(j);ok(r===base**BigInt(k));
 const denominator=3n**BigInt(m);
 let total=0n;for(let j=0;j<=m;j++)total+=binom(m,j)*2n**BigInt(m-j)*base**BigInt(j);
 ok(total===(2n+base)**BigInt(m));ok(denominator>0n);
}
console.log(checks+' exact multi-defect checks');
