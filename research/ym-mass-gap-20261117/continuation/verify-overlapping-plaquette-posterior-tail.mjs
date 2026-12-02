import assert from 'node:assert/strict';
let n=0;
for(let j=1;j<=256;j++){
 const A=(b,c)=>Math.exp(.2*Math.sin(j+b*.2+c*.5)),B=(b,c)=>Math.exp(.23*Math.cos(j+b*.2-c*.5));
 let all=0,a=0,b=0;
 for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++){
  all+=Math.sqrt(A(x,y)*B(y,z))/64;
  a+=A(x,y)/64;b+=B(y,z)/64;
 }
 assert.ok(all<=Math.sqrt(a*b)+1e-12);n++;
 const s=Math.sin(j),t=Math.cos(j),v=Math.sin(j/2);
 assert.ok((s-t)**2<=2*((s-v)**2+(t-v)**2)+1e-12);n++;
}
console.log(n+" fractional overlap and common scalar observation checks passed");
