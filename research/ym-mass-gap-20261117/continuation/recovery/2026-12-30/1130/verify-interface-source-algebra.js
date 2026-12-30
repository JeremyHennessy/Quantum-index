// Floating quaternion/replica algebra checks; deterministic fixture not Wilson sampling.
let seed=137,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),plus=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),sc=(a,k)=>a.map(x=>x*k),norm=a=>Math.sqrt(dot(a,a)),unit=a=>sc(a,1/norm(a)),mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],conj=([a,b,c,d])=>[a,-b,-c,-d],q=()=>unit(Array.from({length:4},()=>2*rand()-1));let checks=0;
function assert(x){if(!x)throw Error("fail "+checks);checks++}
for(let i=0;i<20000;i++){
 let L=q(),R=q(),v=q(),x=q(),y=q(),M=z=>mul(mul(L,z),conj(R)),al=Math.acos(L[0]),ar=Math.acos(R[0]),m=2*Math.sin(Math.abs(al-ar)/2);
 assert(norm(sub(v,M(v)))>=m-1e-12);
 let c=sc(plus(x,y),.5),d=sc(sub(x,y),.5);assert(Math.abs(dot(c,d))<1e-12);
 let u=q(),w=q(),C=sc(plus(u,w),.5),D=sc(sub(u,w),.5);
 let delta=dot(x,M(u))-dot(y,M(w));assert(Math.abs(delta-2*(dot(c,M(D))+dot(d,M(C))))<1e-12);
 let h=1-dot(x,M(u)), hp=1-dot(y,M(w)),S=dot(d,M(C))+dot(c,M(D)),A=dot(d,M(C))-dot(c,M(D));
 assert(Math.abs(S+dot(sub(c,M(C)),sub(d,M(D))))<1e-12);
 assert(Math.abs(S)<=h+hp+1e-12);
 assert(Math.abs(A)<=Math.sqrt(2*h)+Math.sqrt(2*hp)+1e-12);
 let B=x.flatMap((xi,k)=>x.map((xj,j)=>xi*xj-(k===j?.25:0))),Y=y.flatMap((xi,k)=>y.map((xj,j)=>xi*xj-(k===j?.25:0)));
 assert(Math.abs(dot(B,Y)-(dot(x,y)**2-.25))<1e-12);
}
console.log(JSON.stringify({checks,scope:"quaternion mismatch, even tensor, exact two-replica signed bond identity and cold coefficient envelope"}));
