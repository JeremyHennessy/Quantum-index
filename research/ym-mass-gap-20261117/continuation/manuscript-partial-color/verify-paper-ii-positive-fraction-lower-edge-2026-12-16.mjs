function verify(){
let checks=0; const ck=b=>{if(!b)throw Error("check "+checks);checks++};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.sqrt(dot(a,a)),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,t)=>a.map(x=>x*t);
const t0=1/3,d=1/256,u=1/1024,h=1/8192;
for(const A of [1,1.125,1.25])for(const D of [1,1.125,1.25])
for(let mask=0;mask<64;mask++){
 const sign=k=>(mask&(1<<k))?1:-1;
 const t=t0+d*sign(0),s=t0+d*sign(1),xb=u+h*sign(2),yb=h*sign(3),xc=-u+h*sign(4),yc=h*sign(5);
 const X=[0,0,1],Y=[Math.sqrt(1-t*t),0,t],b=[xb,yb,-Math.sqrt(1-xb*xb-yb*yb)],c=[xc,yc,-Math.sqrt(1-xc*xc-yc*yc)];
 const B=[X,Y,b,c].reduce(add),la=Math.sqrt(A*A-s*s),Bp=Math.hypot(B[0],B[1]);
 const w=(D*D-dot(B,B)-A*A-2*B[2]*s)/(2*la*Bp);
 ck(Math.abs(w)<0.85);
 const a0=Math.atan2(B[1],B[0])+Math.acos(w);
 const av=[la*Math.cos(a0),la*Math.sin(a0),s];
 const dv=mul(add(B,av),-1);
 ck(Math.abs(norm(av)-A)<1e-12 && Math.abs(norm(dv)-D)<1e-12);
 ck(norm(add(add(B,av),dv))<1e-12);
 for(let r of [b,c])ck(Math.acos(-r[2])<1/256);
 ck(xb>0 && xc<0 && Math.abs(dot(X,Y))<0.4);
 const V={Y,a:av,c,d:dv};
 for(let [l,r] of [['Y','a'],['Y','c'],['Y','d'],['a','c']])
  ck(Math.abs(V[l][2]+V[r][2])/2>0.30);
}
for(let n=160;n<=4096;n+=8){
 const q=Math.floor(n/8),q0=Math.floor(q/2),k=q-q0+1;
 ck(k>=n/17);
 let f=0;
 for(let j=0;j<=q0;j++)f+=Math.log((n-j)/(n+j+1));
 ck(f<=-((q0+1)**2)/(2*n)+1e-10);
 ck(Math.E*n/(512*k)<0.1);
}
return checks;}
console.log(verify()+" fixture assertions passed");
