// Independent exact checks for consecutive-shift interval gap maps. Run with node.
"use strict";
const ok=(b,s)=>{if(!b)throw Error(s)};
const pos=x=>Math.max(0,x);
const choose=(n,k)=>{if(k<0||k>n)return 0n;let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n+1-j)/BigInt(j);return z;};
const fall=(n,k)=>{let z=1n;for(let i=0;i<k;i++)z*=BigInt(n-i);return z};
const sg=k=>k%2===0?1n:-1n;
let embeddings=0,spanIdentities=0,exactDerivatives=0,modularMatrices=0,rawColumns=0,completionAssignments=0,coverMasks=0;
for(let d=2;d<=18;d++)for(let m=d;m<=d+5;m++)for(let k=0;k<d;k++)for(let l=k+1;l<=d;l++){
 let e=l-k,r=d-e,w=m-d+2,wp=m-e+2,vv=d-l;
 for(const [A,b,X,Y] of [[2n,1n,1n,3n],[-1n,2n,3n,2n],[3n,-2n,-1n,2n],[0n,3n,3n,1n],[2n,-1n,2n,-1n]]){
  const alpha=A*(1n+b)+b, gamma=b*(A*(1n+b)-1n), D=alpha+gamma, Z=alpha*X+gamma*Y,H=X-Y;
  const common=sg(k)*gamma**BigInt(k)*(b*alpha)**BigInt(vv);
  for(let j=0;j<w;j++){
    let total=0n;
    for(let i=0;i<=k;i++)for(let z=0;z<=vv;z++){
      const t=i+z, u=r+j-t;
      ok(0<=u&&u<wp,"all convolution indices remain exactly inside the shorter gap");
      const unstripped=D**BigInt(wp-1-u)*Z**BigInt(u)*H**BigInt(e);
      total+=sg(t)*choose(k,i)*choose(vv,z)*X**BigInt(i)*Y**BigInt(z)*b**BigInt(vv)*unstripped;
    }
    const target=D**BigInt(w-1-j)*Z**BigInt(j)*H**BigInt(d)*common;
    ok(total===target,"exact shorter-interval quotient embedding");
    embeddings++;
  }
  ok(D===A*(1n+b)**2n,"D identity");
  ok(A*alpha-(A+1n)*(A*(1n+b)-1n)===1n,"explicit parameter Bezout identity");
  spanIdentities+=2;
 }
}
function diffColumn(I,K,s,r,k){
 const x=I+s+k,y=K+s+r-k,out=new Map();
 for(let j=0;j<=s;j++){const v=choose(s,j)*fall(x,j)*fall(y,s-j);
  if(v)out.set(x-j,v);
 }
 ok(out.size>0&&Math.min(...out.keys())>=I&&Math.max(...out.keys())<=I+s+r,"lower margins survive");
 exactDerivatives++;return out;
}
function rank(cols,P){
 const m=x=>((x%P)+P)%P;
 function inv(x){let a=1,b=x,z=P-2;for(;z;z>>=1,b=m(b*b))if(z&1)a=m(a*b);return a;}
 const piv=new Map();
 for(const col of cols){
  let f=new Map([...col].flatMap(([k,v])=>{let a=m(Number(v%BigInt(P)));return a?[[k,a]]:[]}));
  while(f.size){
   const k=Math.min(...f.keys()),c=f.get(k),b=piv.get(k);
   if(!b){const z=inv(c);piv.set(k,new Map([...f].map(([i,a])=>[i,m(a*z)])));break;}
   for(const[i,a]of b){const z=m((f.get(i)||0)-a*c);if(z)f.set(i,z);else f.delete(i);}
  }
 }
 return piv.size;
}
const idx=(a,b,x)=>a*4096+b*64+x;
const alpha=[[1,0,1n],[1,1,1n],[0,1,1n]], g0=[[1,0,1n],[1,1,1n],[0,0,-1n]];
function intervalColumns(z,H,J,s,r,I,K){
 const out=[];
 for(let a=0;a<H;a++)for(let b=0;b<J;b++)for(let k=0;k<r;k++){
  const c=diffColumn(I,K,s,r-1,k), d=new Map();
  for(const [i,j,t]of z)for(const [x,v]of c){const n=idx(a+i,b+j,x);d.set(n,(d.get(n)||0n)+t*v);}
  out.push(new Map([...d].filter(x=>x[1])));
 }
 return out;
}
for(let u=0;u<=5;u++)for(let v=0;v<=5;v++)for(let r=0;r<=6;r++)if((u+3*v+5*r)%3===0||u*v*r===0){
 const s=(7*u+3*v+r)%5,I=1+(v%3),K=1+(r%3);
 const cols=[...intervalColumns(alpha,u,v,s,r,I+1,K),...intervalColumns(g0,u,v,s,r,I,K+1)];
 ok(cols.length===2*u*v*r,"proper interval dimensions before overlap");
 const want=2*u*v*r-pos(u-1)*pos(v-1)*pos(r-1);
 for(const P of [1009,65521]){
  ok(rank(cols,P)===want,"independent tensor coefficient rank, not a rank extrapolation");
  modularMatrices++;rawColumns+=cols.length;
 }
 const all=(u+1)*(v+1)*(r+1);
 ok(want<all,"proper intervals leave a genuinely nonzero gap quotient");
 if(u*v*r)ok(all-want===2*(u+v+r),"interior codimension simplifies");
}
for(let d=2;d<=65;d++)for(let w=2;w<=20;w++){
 const n=d+w, selected=[0];for(let j=w+1;j<d;j+=w+1)selected.push(j);selected.push(d);
 ok(selected.length===Math.ceil(d/(w+1))+1,"sparse universal-cover count");
 for(let i=0;i<=n;i++){ok(selected.some(k=>d<=i+k&&i+k<=n),"every polar coefficient has a permitted actual source slot");completionAssignments++;}
 if(d<=11){
  let optimum=d+1;
  for(let mask=0;mask<(1<<(d-1));mask++){
   const pos=[0];for(let k=1;k<d;k++)if(mask&(1<<(k-1)))pos.push(k);pos.push(d);
   const cover=Array.from({length:n+1},(_,i)=>pos.some(k=>d<=i+k&&i+k<=n)).every(Boolean);
   const invariant=pos.slice(1).every((k,i)=>k-pos[i]<=w+1);
   ok(cover===invariant,"exact coefficient interval covering criterion");
   if(cover)optimum=Math.min(optimum,pos.length);coverMasks++;
  }
  ok(optimum===selected.length,"cardinal optimality only for covering all possible positions");
 }
}
console.log(JSON.stringify({embeddings,spanIdentities,exactDerivatives,modularMatrices,rawColumns,completionAssignments,coverMasks}));
