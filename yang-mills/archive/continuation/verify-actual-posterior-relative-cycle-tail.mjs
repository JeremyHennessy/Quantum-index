import assert from 'node:assert/strict';
const p=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],adj=([a,...x])=>[a,...x.map(t=>-t)],d=(x,y)=>Math.hypot(...x.map((v,i)=>v-y[i]));
const q=t=>{const a=[Math.cos(.13*t),Math.cos(.21*t+.7),Math.sin(.76*t),Math.sin(.22*t+1)],h=Math.hypot(...a);return a.map(x=>x/h);};
let n=0;for(let j=1;j<513;j++){
 const a=q(j),b=q(j+1.7),c=q(j+2.3),f=q(j+3.1),v=q(.47*j),w=q(.58*j),k=q(.63*j),t=q(.87*j);
 const e=p(p(k,p(a,adj(b))),adj(t)),g=p(p(k,p(c,adj(f))),adj(t));
 const s=[d(a,v),d(c,v),d(b,w),d(f,w)];
 assert.ok(d(e,g)<=s.reduce((a,x)=>a+x,0)+1e-12);n++;
 for(const r of [1,2,3,5]){assert.ok(s.reduce((a,x)=>a+x,0)**r<=4**(r-1)*s.reduce((a,x)=>a+x**r,0)+1e-10);n++;}
}
console.log(n+" paired relative chord and split-weight algebra checks passed");
