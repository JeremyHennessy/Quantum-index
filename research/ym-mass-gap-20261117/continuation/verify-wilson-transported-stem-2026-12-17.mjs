import assert from 'node:assert/strict';
let count=0,seed=0x3354f87d;
const check=(ok,...data)=>{assert.ok(ok, JSON.stringify(data));++count;};
const close=(a,b,e=3e-9)=>check(Math.abs(a-b)<=e,a,b,e);
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
const one=[1,0,0,0], X=[0,1,0,0], J=[0,0,1,0], K=[0,0,0,1];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const prod=(...q)=>q.reduce(mul,one);
const scale=(a,s)=>a.map(x=>s*x);
const plus=(a,b)=>a.map((x,i)=>x+b[i]);
const sub=(a,b)=>plus(a,scale(b,-1));
const conj=(g,u)=>prod(g,u,inv(g));
const unit=a=>scale(a,1/Math.hypot(...a));
const exp=(a,t)=>{let r=Math.hypot(...a);return plus(scale(one,Math.cos(r*t)),scale(a,r?Math.sin(r*t)/r:t));};
const br=(a,b)=>sub(mul(a,b),mul(b,a));
const Y=scale(K,-1), Z=mul(X,Y);
const trace=(U,S)=>prod(S[0],U[0],S[1],U[1],inv(U[2]),inv(S[2]),inv(U[3]),inv(S[3]))[0];
const U=[X,Y,one,one];
const proof=(a)=> (mul(br(X,sub(sub(a[0],a[2]),a[3])),Z)[0]+mul(br(X,a[1]),mul(Y,X))[0]);
const fd=(a,t)=>{const h=1e-5, S=a.map(x=>exp(x,t));return (trace(U,S.map(q=>conj(exp(X,h),q)))-trace(U,S.map(q=>conj(exp(X,-h),q))))/(2*h);};
for(let R=12;R<=128;R+=2){
 const phi=1/(R*R), t=.125/R;
 const x=(y,w)=>prod(exp(X,-2*phi*y),scale(J,w*Math.max(0,1-phi*(y+.5)**2)));
 const v=(y,w)=>{const q=phi*(y+1),g=y===-1?1:q/Math.sin(q);return prod(exp(X,-Math.PI/2-q),scale(J,w*g));};
 const chi=i=>Math.sin(Math.PI*i/(R+1)), xi=chi;
 let m=0, sum=0, rev=0;
 for(let i=Math.ceil(R/3);i<=Math.floor(2*R/3);i+=2)
  for(let y=-Math.floor(R/4);y<=Math.floor(R/4);y+=2)
   for(let z=Math.ceil(R/3);z<=Math.floor(2*R/3);z+=2){
    const a=[x(y,chi(i)*xi(z)),v(y,chi(i+1)*xi(z)),x(y+1,chi(i)*xi(z)),v(y,chi(i)*xi(z))];
    const p=proof(a),f=fd(a,t),b=fd(a,-t);
    check(p>1.8,p,R);
    check(Math.abs(f-t*p)<=7*t*t,f,t*p);
    check(Math.abs(b+t*p)<=7*t*t,b,t*p);
    ++m;sum+=f;rev+=b;
   }
 const paired=.5*(sum*sum+rev*rev);
 check(m>=R**3/600,m,R);check(paired/(4*m)>=.7*m*t*t,paired,m,R);
}
for(let k=0;k<768;k++){
 const randQ=()=>unit(one.map(()=>rand()-.5));
 const r=randQ(),v=randQ(),w=randQ(),P=randQ(), V=randQ(), a=conj(randQ(),J),s=exp(a,rand()-.5);
 const linkT=(P,V,s)=>prod(inv(P),s,P,V);
 const pp=prod(r,P,inv(v)), vv=prod(v,V,inv(w)), ss=conj(r,s);
 const got=linkT(pp,vv,ss),want=prod(v,linkT(P,V,s),inv(w));
 got.forEach((x,i)=>close(x,want[i]));
 const back=linkT(P,linkT(P,V,s),inv(s));
 back.forEach((x,i)=>close(x,V[i]));
}
console.log(count+' ordered quaternion derivative, noncancelling cut, covariance and inverse checks');
