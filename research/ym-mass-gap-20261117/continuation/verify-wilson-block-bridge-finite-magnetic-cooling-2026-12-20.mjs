import assert from 'node:assert/strict';
// Two periodic blocks, two spatial links with bit-valued fields, and one fine
// bridge variable per spatial link/block. Exact normalized bridge law.
const LCM=13n*12n; // K^2 = [[13,12],[12,13]] for K=[[3,2],[2,3]]
const K=(x,y)=>x===y?3n:2n, K2=(x,y)=>x===y?13n:12n;
const bits=(n,j)=>n>>j&1;
const flags=[[0,2],[1,3],[2,0],[3,1],[0,1,2,3],[2,3,0,1]];
const w=new Map(), configs=[];
let Z=0n, F=0n, G=0n, FG=0n, raw=0n, assertions=0;
for(let x=0;x<16;x++){
 let direct=0n;
 for(let z=0;z<16;z++){
   let f=1n;
   for(let e=0;e<4;e++)f*=K(bits(x,e),bits(z,e))*K(bits(z,e),bits(x,e^2));
   for(let b=0;b<2;b++)f*=bits(z,2*b)===bits(z,2*b+1)?3n:2n;
   direct+=f*LCM**4n;
 }
 raw+=direct;
 let sum=0n;
 for(let m=0;m<64;m++){
   let eweight=1n, bridge=0n;
   for(let e=0;e<4;e++){const k=K2(bits(x,e),bits(x,e^2));eweight*=bits(m,e)?k-12n:12n;}
   if(eweight===0n)continue;
   for(let z=0;z<16;z++){
     let f=1n;
     for(let e=0;e<4;e++){
       const a=bits(x,e),b=bits(x,e^2),q=bits(z,e);
       f*=K(a,q)*K(q,b)*(LCM/K2(a,b));
     }
     for(let b=0;b<2;b++)f*=bits(m,4+b)?BigInt(bits(z,2*b)===bits(z,2*b+1)):2n;
     bridge+=f;
   }
   const h=eweight*bridge;if(!h)continue;
   configs.push([x,m,h]);w.set(64*x+m,h);sum+=h;
   const f=BigInt(bits(x,0)),g=BigInt(bits(x,1));
   Z+=h;F+=h*f;G+=h*g;FG+=h*f*g;
 }
 assert.equal(sum,direct);assertions++;
}
assert.equal(raw,Z);assertions++;
let s=0n,c=0n,swaps=0;
for(const [x,m,h] of configs)for(const [y,n,k] of configs){
 let U=1;
 for(let j=0;j<4;j++)for(let e=0;e<6;e++)if(bits(m|n,e) && flags[e].some(v=>bits(U,v)))for(const v of flags[e])U|=1<<v;
 const f=bits(x,0)-bits(y,0),g=bits(x,1)-bits(y,1),t=h*k*BigInt(f*g);
 s+=t;
 if(bits(U,1)){c+=t;continue;}
 let I=0;
 for(let e=0;e<6;e++)if(flags[e].every(v=>bits(U,v)))I|=1<<e;
 const xx=x^((x^y)&U),yy=y^((x^y)&U),mm=m^((m^n)&I),nn=n^((m^n)&I);
 assert.equal(w.get(64*xx+mm)*w.get(64*yy+nn),h*k);assertions++;
 assert.equal(bits(xx,0)-bits(yy,0),-f);assertions++;
 assert.equal(bits(xx,1)-bits(yy,1),g);assertions++;
 swaps++;
}
assert.equal(s,c);assertions++;
assert.equal(s,2n*(FG*Z-F*G));assertions++;
console.log(assertions+' exact bridge-normalization and switching checks, '+swaps+' disconnected pairs');
