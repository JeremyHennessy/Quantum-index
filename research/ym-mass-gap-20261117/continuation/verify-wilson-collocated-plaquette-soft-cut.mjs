import assert from 'node:assert/strict';
const prod=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const inv=([a,b,c,d])=>[a,-b,-c,-d], scalar=(a,b,c)=>prod(prod(a,b),inv(c))[0];
const U=[[1n,1n,1n,1n],[1n,-1n,1n,1n],[2n,0n,0n,0n],[0n,2n,0n,0n],[0n,0n,2n,0n],[0n,0n,0n,2n]];
let seed=9112, checks=0;
const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>7)%n;
const q=()=>Array.from({length:4},()=>BigInt(rand(31)-15));
for(let k=0;k<10000;k++){
 const a=q(),b=q(),c=q(),s=U[rand(U.length)],ns=s.reduce((z,v)=>z+v*v,0n);
 assert.equal(scalar(prod(s,a),b,prod(s,c)),ns*scalar(a,b,c)); checks++;
 assert.equal(scalar(prod(s,a),b,c),[0,1,2,3].reduce((z,i)=>z+s[i]*scalar(prod(Array.from({length:4},(_,j)=>i===j?1n:0n),a),b,c),0n)); checks++;
}
for(let x=-9n;x<=9n;x++){
 const chars=[1n,x];
 for(let n=1;n<256;n++) chars.push(x*chars[n]-chars[n-1]);
 for(let n=0;n<256;n++) {assert.equal(x*chars[n],chars[n+1]+(chars[n-1]??0n)); checks++;}
}
let nonzero=0;
for(let J=0;J<9;J++) for(let i=0;i<12;i++) for(let j=0;j<12;j++){
 const h=i===j?2:Math.abs(i-j)===1?-1:0;
 const q=+(i<=J),qp=+(j<=J),ep=+(j<=J+1),e=+(i===J+1);
 assert.equal(q*h,q*h*ep); checks++;
 assert.equal(h-(1-q)*h*(1-qp),q*h*ep+e*h*qp); checks++;
 if(i===J&&j===J+1&&h) nonzero++;
}
assert.equal(nonzero,9);
console.log(checks+" exact local geometry, character, and projector checks");
