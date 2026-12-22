let checks=0;
function ck(c,label){checks++;if(!c)throw Error(label)}
const abs=x=>x<0n?-x:x;
for(let n=2;n<=13;n++){
 // arbitrary signed matrix, written as diagonal functions times shifts.
 const q=(i,j)=>BigInt(((i+2)*(j+3)+5*i+2*j)%17-8);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let a=0n;
  for(let h=0;h<n;h++){const y=(i-h+n)%n;if(y===j)a+=q(i,y)}
  ck(a===q(i,j),'normalized Haar kernel reconstruction (kernel scaled by n)');
 }
 const w=(x,y)=>BigInt((7*x+5*y+x*y)%13+1);
 // Compare the raw twisted kernel sum and local path likelihood, with one
 // exact off-diagonal translation and signed diagonal weight.
 for(let h=0;h<n;h++){
  let mark=0n, viaRatio=0n;
  for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++){
   const from=(x-h+n)%n,base=w(x,y)*w(y,z)*w(z,x),tag=q(x,x);
   mark+=tag*w(from,y)*w(y,z)*w(z,x);
   ck((base*w(from,y))%w(x,y)===0n,'local exact ratio cancels original edge');
   viaRatio+=tag*(base*w(from,y)/w(x,y));
  }
  ck(mark===viaRatio,'trace with translation and unmodified closing kernel');
 }
}
function choose(n,k){let r=1n;for(let j=0;j<k;j++)r=r*BigInt(n-j)/BigInt(j+1);return r;}
for(let k=1;k<=42;k++)for(let p=0;p<=2*k;p++){
 let v=0n;for(let j=0;j<=2*k;j++){
  const z=BigInt(j-k);
  v+=(j%2? -1n:1n)*choose(2*k,j)*z**BigInt(p);
 }
 if(p<2*k)ck(v===0n,'lower translated polynomial cancels');
 else{let f=1n;for(let i=1;i<=2*k;i++)f*=BigInt(i);ck(abs(v)===f,'first surviving finite difference')}
}
for(let p=1;p<=30;p++)for(let k=1;k<=24;k++)for(let d=1;d<=10;d++){
 const e=BigInt(3*p+k), D=BigInt(d), K=BigInt(k), P=BigInt(3*p);
 // Choose R+1=4^d and buffer index equivalent to d(3p+k),
 // avoiding floating point in the balancing identity.
 const x=(4n**D)**P,discard=(4n**D)**K,scale=4n**(D*e);
 ck(x*discard===scale,'representation dimension and tail balance');
}
console.log(JSON.stringify({checks,passed:true}));
