// Finite corroboration of modular traces and exact compact Bianchi costs.
"use strict";
const assert=(a,m)=>{if(!a)throw Error(m)};
const near=(a,b,t,m)=>assert(Math.abs(a-b)<=t*(1+Math.max(Math.abs(a),Math.abs(b))),m+": "+a+" vs "+b);
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((q,x,k)=>q+x*b[k][j],0)));
const tr=a=>a[0][0]+a[1][1], diag=(a,b)=>[[a,0],[0,b]];
const plus=(a,b)=>a.map((r,i)=>r.map((x,j)=>x+b[i][j])), times=(a,c)=>a.map(r=>r.map(x=>x*c));
const trans=a=>a[0].map((_,i)=>a.map(r=>r[i]));
function fun(a,f){
 const c=(a[0][0]+a[1][1])/2,d=(a[0][0]-a[1][1])/2,e=a[0][1],r=Math.hypot(d,e);
 if(r<1e-10)return diag(f(c),f(c));
 const f1=f(c+r), f2=f(c-r),z=(f1+f2)/2,s=(f1-f2)/(2*r);
 return [[z+s*d,s*e],[s*e,z-s*d]]
}
let seed=722951;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/(2**32));
let logs=0,wedges=0,exactInverse=0,unpinchedFailures=0;
for(let n=0;n<144;n++){
 const t0=.5+.5*rnd(), t1=.018+.29*rnd(), t=diag(t0,t1),N=2+n%7;
 const u=2*Math.PI*rnd(),c=Math.cos(u),s=Math.sin(u),U=[[c,-s],[s,c]],a=7*rnd()-3.5,b=7*rnd()-3.5;
 const W=mul(mul(U,diag(a,b)),trans(U)),B=mul(mul(U,diag(Math.exp(-a),Math.exp(-b))),trans(U)),Binv=mul(mul(U,diag(Math.exp(a),Math.exp(b))),trans(U));
 const Ts=diag(Math.sqrt(t0),Math.sqrt(t1)),X=mul(mul(Ts,B),Ts);
 const Y=plus(fun(X,Math.log),times(diag(Math.log(t0),Math.log(t1)),-1)), Y2=mul(Y,Y);
 const C=plus(plus(B,Binv),diag(-2,-2));
 const Tn=diag(t0**N,t1**N),Z=tr(Tn);
 near(tr(mul(X,diag(t0**(N-1),t1**(N-1)))),tr(mul(Tn,B)),5e-10,"actual positive tilt moment");
 const Xinv=fun(X,x=>1/x);
 near(tr(mul(Xinv,diag(t0**(N+1),t1**(N+1)))),tr(mul(Tn,Binv)),3e-9,"actual inverse form moment");
 exactInverse++;
 for(let i=0;i<2;i++)assert(Y2[i][i]<=C[i][i]+1e-9,"pinched quadratic comparison");
 const gap=plus(C,times(Y2,-1));if(gap[0][0]*gap[1][1]-gap[0][1]**2<-1e-9)unpinchedFailures++;
 if(n===0)near(tr(mul(Tn,fun(W,x=>Math.cosh(x)*2-2))),tr(mul(Tn,C)),1e-9,"native symmetric cost");
 for(const theta of [0,.13,.49,.5,.87,1]){
   const w0=Math.abs(Y[0][1])**2*t0**(theta*N)*t1**((1-theta)*N)/Z;
   const c0=t0**N*C[0][0]/Z,c1=t1**N*C[1][1]/Z;
   assert(w0<=c0**theta*c1**(1-theta)+1e-9,"separate original selected energy weights");
   const y=tr(mul(Tn,Y2))/Z;
   assert(y<=tr(mul(Tn,C))/Z+1e-9,"thermal quadratic comparison");
   wedges++;
 }
 logs++
}
const qmul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
a[0]*b[2]+a[2]*b[0]+a[3]*b[1]-a[1]*b[3],
a[0]*b[3]+a[3]*b[0]+a[1]*b[2]-a[2]*b[1]];
const qinv=q=>[q[0],-q[1],-q[2],-q[3]];
const randomQ=(eps)=>{
 const z=Array.from({length:3},()=>2*rnd()-1),m=Math.hypot(...z);
 if(eps===null){const u=[2*rnd()-1,...z],r=Math.hypot(...u);return u.map(x=>x/r);}
 const a=eps*m;return [Math.cos(a),...z.map(x=>Math.sin(a)*x/m)]
};
const cubeFaces=[[0,1,2],[0,2,1],[2,0,1],[2,1,0],[1,2,0],[1,0,2]];
let cubes=0,faceCosts=0,layerControls=0;
for(const L of [3,4,5])for(const eps of [null,.75,.12,.015])for(let k=0;k<4;k++){
 const dir=[0,1,2,3],S=Array.from({length:L**4},()=>dir.map(()=>randomQ(eps)));
 const ix=v=>v.reduce((x,y)=>x*L+y,0),add=(x,i)=>x.map((z,j)=>i===j?(z+1)%L:z);
 function f(x,i,j){
   return 1-qmul(qmul(qmul(S[ix(x)][i],S[ix(add(x,i))][j]),qinv(S[ix(add(x,j))][i])),qinv(S[ix(x)][j]))[0]
 }
 const x=dir.map(()=>Math.floor(rnd()*L));
 function path(x,ds){let U=[1,0,0,0];for(const i of ds){U=qmul(U,S[ix(x)][i]);x=add(x,i)}return U}
 const F=cubeFaces.map(p=>path(x,p));
 const d=F.map((u,i)=>1-qmul(u,qinv(F[(i+1)%6]))[0]);
 d.forEach((v,i)=>{assert(v<=5*(d.reduce((s,c)=>s+c,0)-v)+1e-13,"cube chord bound");cubes++;});
 const p=f(x,0,1), h=[];
 for(const q of [2,3])for(const side of [0,1]){
    const y=side?add(x,q):x.map((z,i)=>i===q?(z+L-1)%L:z);
    const far=side?add(x,q):y;
    h.push(f(far,0,1),f(y,0,q),f(add(y,1),0,q),f(y,1,q),f(add(y,0),1,q));
 }
 assert(.8*p<=h.reduce((a,b)=>a+b,0)+1e-13,"four distinct cube halos");faceCosts++;
 let central=0,halo=0;
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++){
    const x0=[i,j,k,0],xl=[i,j,k,L-1],xr=[i,j,k,1];
    for(let m=0;m<3;m++){
        halo+=f(x0,m,3)+f(xl,m,3);
        for(let n=m+1;n<3;n++){central+=f(x0,m,n);halo+=f(xl,m,n)+f(xr,m,n);}
    }
 }
 assert(2*central<=20*halo+1e-12,"entire spatial slice strip redistribution");
 layerControls++;
}
const V=4**4,alpha=.5*(1-1/V);
assert((1-alpha)**(-.5)<=Math.sqrt(2),"Maxwell once-tilted control");
near((1-2*alpha)**(-.5),Math.sqrt(V),1e-15,"Maxwell twice-tilted volume control");
console.log(JSON.stringify({logs,wedgeControls:wedges,exactInverse,unpinchedFailures,cubeFaceTrials:cubes,oneFaceControls:faceCosts,denseLayerControls:layerControls,maxwellControls:2}));
