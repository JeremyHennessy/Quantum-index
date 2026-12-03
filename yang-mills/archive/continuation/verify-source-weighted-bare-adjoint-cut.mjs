import assert from 'node:assert/strict';
let state=61177003;
const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0), sc=(q,c)=>q.map(x=>x*c);
const sub=(x,y)=>x.map((v,i)=>v-y[i]), norm2=q=>dot(q,q);
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const prod=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X];
const star=([q,...v])=>[q,...sc(v,-1)], act=(q,v)=>prod(prod(q,[0,...v]),star(q)).slice(1);
const randomq=()=>{const u=rnd(),p=2*Math.PI*rnd(),t=2*Math.PI*rnd();return [Math.sqrt(u)*Math.cos(p),Math.sqrt(u)*Math.sin(p),Math.sqrt(1-u)*Math.cos(t),Math.sqrt(1-u)*Math.sin(t)];};
const randomv=()=>[2*rnd()-1,2*rnd()-1,2*rnd()-1];
let checks=0, count=0;
for(let j=0;j<4096;j++){
 const s=randomq();if(norm2(s.slice(2))<.16)count++;
 const edge=Array.from({length:4},randomq), site=Array.from({length:4},randomv);
 const hol=edge.reduce(prod), l=norm2(sub(site[0],act(hol,site[0]))), r=4*edge.reduce((v,q,i)=>v+norm2(sub(site[i],act(q,site[(i+1)%4]))),0);
 assert.ok(l<=r+1e-12);checks++;
 assert.ok(Math.abs(l-4*norm2(cross(hol.slice(1),site[0])))<1e-11);checks++;
 const h=randomq(), a=hol.slice(1), b=h.slice(1), a2=norm2(a), b2=norm2(b), det=norm2(cross(a,b)), low=det/Math.max(a2+b2,1e-300);
 const V=randomv(), test=norm2(cross(a,V))+norm2(cross(b,V));
 assert.ok(test>=low*norm2(V)-1e-12);checks++;
}
assert.ok(Math.abs(count/4096-.16)<.02);checks++;
for(let i=1;i<=64;i++){
 const q=.65+.34*i/64,d=i%9+1;
 let c=1,sum=0;
 for(let k=0;k<=4096;k++){if(k>=d)sum+=c*q**k;c*= (k+.5)/(k+1);}
 assert.ok(sum<=q**(d/2)/Math.sqrt(1-Math.sqrt(q))+1e-12);checks++;
}
console.log(checks+" geometric, Haar, Gram, and fractional series checks passed");
