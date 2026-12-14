// Independent weighted onset replay by literal divided-power derivatives.
// No factorial-binomial closed form, no reduction of either powered quotient.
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
function bracket(q,m,i,j){
 let dp=[1];
 for(let t=0;t<m;t++){
  const d=q+t,out=Array(t+2).fill(0);
  for(let k=0;k<=t;k++){
   const x=i+k,y=j+t-k,a=dp[k];
   out[k]=mod(out[k]+a*(d-x+1)*(y+1));
   out[k+1]=mod(out[k+1]-a*(x+1)*(d-y+1));
  }
  dp=out;
 }
 return dp;
}
// One literal directional derivative per step. [a,b,u,v] means
// first-coordinate term a*∂0; second-coordinate term b*U^u V^v ∂1.
function derivativeTable(n, steps, normal){
 const L=normal+1;
 return Array.from({length:n+1},(_,k)=>{
  let dp=new Map([[k*L*L,1]]),d=n;
  for(const [a,b,u,v] of steps){
   const next=new Map;
   for(const [j,w] of dp){
    const x=Math.floor(j/(L*L));
    if(a&&x<d)acc(next,j,w*a);
    if(b&&x>0){const dx=Math.floor((j%(L*L))/L),dy=j%L;ok(dx+u<=normal&&dy+v<=normal,"coefficient degree");acc(next,j-L*L+u*L+v,w*b);}
   }
   dp=next;d--;
  }
  return [...dp].map(([j,w])=>[Math.floor(j/(L*L)),Math.floor((j%(L*L))/L),j%L,w]);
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
 const signs=[[1,1],[1,-1],[-1,1],[-1,-1]], rk=p1?signs.map(()=>makeRank(Nout)):[makeRank(Nout)];
 let count=0,inputOrbits=0,baseCols=0;
 for(let i=0;i<=q;i++)for(let j=p1?i:0;j<=q;j++){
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
  for(let b=Math.max(0,rr-P+1);b<=Math.min(P-1,p1?Math.floor(rr/2):rr);b++){
   const v=rr-b;inputOrbits++;
   if(!p1){
    count++;const row=new Map;
    for(const [X,Y,x,y,a] of reps){const U=b+x,V=v+2*A-x;ok(y===0,"second normal in origin chart");if(U<P&&V<P)row.set((X*width+Y)*P+U,a);}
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
const lst=[];
for(let q=3;q<=5;q++)for(let n=8*q;n<8*q+8;n++)for(let delta=0;delta<=q;delta++)for(let eps=0;eps<=q;eps++){
 if(n>=Math.max(7*q+6-2*delta,6*q+Math.max(delta,eps)+4))continue;
 lst.push({q,n,delta,eps});
}
ok(lst.length===37,"onset coverage");
for(const c of lst){
 const a=build(c,"P0",2);
 const b=a.rank===a.inputs?a:build(c,"P0",1);
 const d=build(c,"P1");
 ok(b.rank===b.inputs&&d.rank===d.inputs,"failed full-rank check "+JSON.stringify({c,a,b,d}));
 console.log(JSON.stringify({...c,p0:b.inputs,p1:d.inputs,spec:a.rank===a.inputs?2:1}));
}

