// Deterministic pointwise checks. No Monte Carlo and no claim of physical decay.
function mul(a,b){const [w,x,y,z]=a,[W,X,Y,Z]=b;return [w*W-x*X-y*Y-z*Z,w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W]}
const star=([w,x,y,z])=>[w,-x,-y,-z], norm=x=>x.reduce((s,z)=>s+z*z,0),plus=(x,y)=>x.map((z,i)=>z+y[i]),scale=(x,c)=>x.map(z=>z*c);
const prod=(...q)=>q.reduce(mul);
const from=(x,b)=>[Math.sqrt(1-norm(x)/b),...scale(x,b**-.5)];
const dist=(x,y)=>Math.sqrt(norm(plus(x,scale(y,-1))));
const vec=(n,j)=>Array.from({length:3},(_,i)=>1.5*Math.sin((n+1)*1.3+(j+1)*2.1+i*1.8));
const chart=(x,y,a,b,c,d,B)=>{
const X=from(x,B),Y=from(y,B),A=from(a,B),C=from(b,B);
const W=prod(X,A,star(Y)),P=mul(X,C);
const log=B*(c*(X[0]-1)+d*(Y[0]-1)+(W[0]-1));
const log0=-(5*norm(x)+5*norm(y)+norm(plus(plus(x,scale(y,-1)),a)))/2;
const obj=B*norm(plus(W.slice(1),P.slice(1)));
const obj0=norm(plus(plus(scale(x,2),scale(y,-1)),plus(a,b)));
return [Math.abs(log-log0),Math.abs(obj-obj0)];
};
let mx=[0,0],cad=0;
for(let n=0;n<384;n++){
 const [x,y,a,b]=Array.from({length:4},(_,i)=>vec(n,i));
 const vals=[1024,16384].map(B=>chart(x,y,a,b,5-2/B,5-3/B,B));
 for(let i=0;i<2;i++){if(vals[1][i]>0.16)throw Error('chart');mx[i]=Math.max(mx[i],vals[1][i]);}
 const B=1024,X=from(x,B),Y=from(y,B),A=from(a,B),C=from(b,B);
 const U0=from(vec(n,4),8),v0=from(vec(n,5),8),R=from(vec(n,6),8);
 const L=prod(star(U0),A,star(R),v0), T=prod(star(U0),C);
 const U=mul(X,U0),v=prod(R,Y,star(R),v0);
 if(dist(prod(U,L,star(v),R),prod(X,A,star(Y)))>1e-12||dist(mul(U,T),mul(X,C))>1e-12)throw Error('word');
 // Check the analytic means solve the two-block system, and the projected covariance.
 const xbar=scale(a,-1/7),ybar=scale(a,1/7);
 if(dist(plus(scale(xbar,6),scale(ybar,-1)),scale(a,-1))>1e-12||dist(plus(scale(ybar,6),scale(xbar,-1)),a)>1e-12||
 dist(plus(plus(scale(xbar,2),scale(ybar,-1)),plus(a,b)),plus(scale(a,4/7),b))>1e-12||
 (2*(2*6-1)-(2-6))*3!==78)throw Error('Gaussian');
 cad++;
}
console.log(JSON.stringify({cases:cad,maxLog:mx[0],maxObservable:mx[1]}));
