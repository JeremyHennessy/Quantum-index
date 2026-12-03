import assert from 'node:assert/strict';
const m=([a,b,c,d],[x,y,z,w])=>[a*x-b*y-c*z-d*w,a*y+b*x+c*w-d*z,a*z-b*w+c*x+d*y,a*w+b*z-c*y+d*x];
const c=([a,b,c,d])=>[a,-b,-c,-d], norm=x=>Math.hypot(...x),d=(a,b)=>norm(a.map((x,i)=>x-b[i]));
const ad=(a,b)=>m(m(a,b),c(a));
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
let seed=4234,pairs=0,loops=0,matrices=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%509)-254;
function q(){const x=Array.from({length:4},rand),n=norm(x);return n?x.map(f=>f/n):[1,0,0,0];}
const h=x=>1-x[0],I=[1,0,0,0];
for(let k=0;k<10000;k++){
 const U=q(),V=q(),a=q(),b=q(),aa=q(),bb=q();
 const p=m(m(m(U,b),c(V)),c(a)), pp=m(m(m(U,bb),c(V)),c(aa));
 const η=m(aa,c(a)),τ=m(bb,c(b));
 assert(d(pp,m(m(ad(U,τ),p),c(η)))<1e-13);
 assert(d(η,ad(U,τ))**2<=4*(h(p)+h(pp))+1e-13);
 pairs++;
 const a1=q(),a2=q(),x=q();
 const n=k%7+2,P=Array.from({length:n},q),eta=Array.from({length:n},q);let H=I,arg=0;
 for(let i=0;i<n;i++){H=m(H,P[i]);arg+=d(eta[i],ad(P[i],eta[(i+1)%n]))**2;}
 assert(d(eta[0],ad(H,eta[0]))**2<=n*arg+1e-13);loops++;
 const vv=a1.slice(1),ww=a2.slice(1),xx=x.slice(1),ev=norm(cross(vv,ww))**2/(norm(vv)**2+norm(ww)**2);
 assert(norm(cross(vv,xx))**2+norm(cross(ww,xx))**2>=ev*norm(xx)**2-1e-14);matrices++;
}
console.log({pairedQuaternions:pairs,loopHolonomies:loops,minimumCurvatureBounds:matrices});
