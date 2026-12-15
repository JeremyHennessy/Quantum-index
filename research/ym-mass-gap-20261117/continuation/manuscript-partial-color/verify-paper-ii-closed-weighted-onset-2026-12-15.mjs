// Additive weighted onset cross-check. Literal derivative/packed elimination core
// adapted from verify-paper-ii-divided-power-onset-2026-12-14.mjs.
// Independent closed-binomial coefficient assembly; inherited packed rank engine.
const mode="sectors";
const p=32749, even=n=>!(n&1), mod=n=>((n%p)+p)%p;
const ok=(x,m)=>{if(!x)throw Error(m)};
for(let k=2;k*k<=p;k++)ok(p%k!==0,"prime");
function inv(v){let a=1,n=p-2;while(n){if(n&1)a=a*v%p;v=v*v%p;n>>=1;}return a;}
function acc(a,k,v){const t=mod((a.get(k)||0)+v);if(t)a.set(k,t);else a.delete(k);}
function makeRank(size){
 const vals=new Uint16Array((size+31)&~31),flags=new Uint32Array(vals.length/32);
 const piv=new Map();
 function put(k,v){vals[k]=v;if(v)flags[k>>5]|=1<<(k&31);else flags[k>>5]&=~(1<<(k&31));}
 return {rank:()=>piv.size, insert(row){
  let top=0;
  for(const [k,v] of row){ok(k>=0&&k<size,"row bounds");put(k,v);top=Math.max(top,k>>5);}
  while(top>=0){
   const word=flags[top];if(!word){top--;continue;}
   const key=(top<<5)+31-Math.clz32(word),factor=vals[key];
   const known=piv.get(key);
   if(known){
    const [is,vs]=known;
    for(let j=0;j<is.length;j++){const k=is[j],amt=(factor*vs[j])%p;let v=vals[k]-amt;if(v<0)v+=p;put(k,v);}
   }else{
    const pos=[],data=[],r=inv(factor);
    for(let k=top;k>=0;k--){
     let w=flags[k];while(w){const bit=w&-w,i=(k<<5)+31-Math.clz32(bit);pos.push(i);data.push(vals[i]*r%p);vals[i]=0;w^=bit;}
     flags[k]=0;
    }
    piv.set(key,[Uint16Array.from(pos),Uint16Array.from(data)]);return;
   }
  }
 }};
}
// Divided-power monomial X0^[degree-x] X1^[x], and similarly for Y.
// Multiply the invariant determinant m times, in that basis.
// Closed binomial assembly; no iterative bracket times coordinate or derivative maps.
const fa=[1];for(let n=1;n<=100;n++)fa.push(fa[n-1]*n%p);
const fi=fa.map(inv);
const ch=(n,k)=>k<0||k>n?0:fa[n]*fi[k]%p*fi[n-k]%p;
function bracket(q,m,i,j){
 return Array.from({length:m+1},(_,k)=>mod((k%2?-1:1)*ch(m,k)*fa[q-i+m-k]%p*fi[q-i]%p*fa[i+k]%p*fi[i]%p*fa[q-j+k]%p*fi[q-j]%p*fa[j+m-k]%p*fi[j]));
}
function derivativeTable(n,steps,normal){
 let pure0=0,pure1=0,su=0,sv=0;
 for(const [a,b,u,v] of steps){
  if(a===1&&b===0) pure0++;
  else if(a===0&&b===1&&u===0&&v===0) pure1++;
  else if(a===1&&b===1&&u===1&&v===0)su++;
  else if(a===1&&b===1&&u===0&&v===1)sv++;
  else throw Error("not the rank-one normal chart");
 }
 return Array.from({length:n+1},(_,k)=>{
  const r=[];
  for(let u=0;u<=su;u++)for(let v=0;v<=sv;v++){
   const x=k-pure1-u-v,f=n-k-pure0-su-sv+u+v;
   if(x>=0&&f>=0)r.push([x,u,v,ch(su,u)*ch(sv,v)%p]);
  }return r;
 });
}
function build(cas,chart,dl=2){
 const {q,n,delta,eps}=cas;
 const s=q+1,A=s-delta,B=s-eps,m=n-q,P=m+delta,D=n-A-2*s-B, da=n+2*delta;
 const add=(n,z)=>Array.from({length:n},()=>z), p1=chart==="P1";
 const steps=p1?[...add(A,[1,0,0,0]),...add(s,[1,1,1,0]),...add(s,[1,1,0,1]),...add(B,[0,1,0,0])]:
       [...add(s,[1,0,0,0]),...add(s,[0,1,0,0]),...add(B,[1,dl,0,0]),...add(A,[1,1,1,0])];
 const norm=p1?2*s:2*A, table=derivativeTable(n,steps,norm);
 const L=norm+1, width=D+1, Nout=(D+1)**2*P;
 ok(Nout<65536,"packed row index width");
 const split=p1&&mode!=="unsplit";
 const signs=[[1,1],[1,-1],[-1,1],[-1,-1]], rk=split?signs.map(()=>makeRank(Nout)):[makeRank(Nout)];
 let count=0,inputOrbits=0,baseCols=0;
 for(let i=0;i<=q;i++)for(let j=split?i:0;j<=q;j++){
  const dp=bracket(q,m,i,j), cols=new Map;
  for(let k=0;k<=m;k++)if(dp[k]){
   const x=table[i+k],y=table[j+m-k],a=dp[k];
   for(const [X,U,V,ax] of x)for(const [Y,u,v,by] of y){
    if(p1)ok(U+u+V+v===i+j+m-X-Y-2*B,"normal order exact");
    acc(cols,((X*width+Y)*L+U+u)*L+V+v,((a*ax)%p)*by);
   }
  }
  const rr=p1?n+q+delta-eps-i-j:da;
  const reps=[...cols].map(([k,a])=>{const v=k%L,u=Math.floor(k/L)%L,j=Math.floor(k/(L*L));return [Math.floor(j/width),j%width,u,v,a];});
  for(let b=Math.max(0,rr-P+1);b<=Math.min(P-1,split?Math.floor(rr/2):rr);b++){
   const v=rr-b;inputOrbits++;
   if(!split){
    count++;const row=new Map;
    for(const [X,Y,x,y,a] of reps){const U=b+x,V=p1?v+y:v+2*A-x;ok(p1||y===0,"second normal in origin chart");if(U<P&&V<P)row.set((X*width+Y)*P+U,a);}
    rk[0].insert(row);continue;
   }
   for(let si=0;si<4;si++){
    const [sx,su]=signs[si];if(i===j&&sx<0||b===v&&su<0)continue;
    count++;const tx=even(m)?sx:-sx,row=new Map;
    for(let [X,Y,x,y,a] of reps){
     let U=b+x,V=v+y;if(U>=P||V>=P)continue;
     if(X===Y&&tx<0||U===V&&su<0)continue;
     if(X>Y){[X,Y]=[Y,X];a*=tx;}
     if(U>V){U=V;a*=su;}
     acc(row,(X*width+Y)*P+U,a);
    }
    rk[si].insert(row);
   }
  }
 }
 for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
  const r=p1?n+q+delta-eps-i-j:da;
  baseCols+=Math.max(0,Math.min(P-1,r)-Math.max(0,r-P+1)+1);
 }
 ok(count===baseCols,"independent unsymmetrized dimension");
 return {inputs:count,rank:rk.reduce((a,k)=>a+k.rank(),0),sector:rk.map(k=>k.rank())};
}

const rows=[];
for(let q=3;q<=5;q++)for(let n=8*q;n<8*q+8;n++)for(let delta=0;delta<=q;delta++)for(let eps=0;eps<=q;eps++){
 if(n>=Math.max(7*q+6-2*delta,6*q+Math.max(delta,eps)+4))continue;
 const c={q,n,delta,eps}, a=build(c,"P1");ok(a.rank===a.inputs,"closed binomial rank");
 rows.push({...c,rank:a.rank,sectors:a.sector});
 if(typeof checkpoint==="function")checkpoint(rows.at(-1));
}
ok(rows.length===37&&rows.reduce((a,b)=>a+b.rank,0)===19711,"rank inventory");
console.log(JSON.stringify({mode,p,rows}));
