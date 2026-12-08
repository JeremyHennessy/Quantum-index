// Characteristic-zero polynomial-identity certificate on a unisolvent support-offset grid.
const check=(p,msg)=>{if(!p)throw Error(msg);};
const limit=12;
const C=Array.from({length:160},(_,n)=>Array(n+1).fill(1n));for(let n=1;n<C.length;n++)for(let j=1;j<n;j++)C[n][j]=C[n-1][j-1]+C[n-1][j];
const bin=(n,k)=>n>=0&&k>=0&&k<=n?C[n][k]:0n;
const sg=n=>n%2?-1n:1n;
const fall=(x,k)=>{let z=1n;for(let j=0;j<k;j++)z*=BigInt(x-j);return z;};
const rise=(x,k)=>fall(x+k-1,k);
const fac=k=>k<0?0n:fall(k,k);
let grid=0, coefficients=0, top=0, normalized=0, closedC=0;
function read(M,A,u,v){
  const B=M-A,P=v+A-M+1,Q=u+B-M+1;
  const ru=Array.from({length:M+1},(_,i)=>rise(P,i)),rv=Array.from({length:M+1},(_,j)=>rise(Q,j));
  const fu=Array.from({length:M+1},(_,i)=>Array.from({length:M-i+1},(_,r)=>fall(u-i,r)));
  const fv=Array.from({length:M+1},(_,j)=>Array.from({length:M-j+1},(_,s)=>fall(v-j,s)));
  return [0,1,2].map(row=>{
    const h=row===2?0:row,e=row===2?0:1,alpha=A-h,beta=B-e+h,L=M-e;
    if(alpha<0||beta<0)return [];
    const array=Array.from({length:M+1},(_,i)=>Array.from({length:M-i+1},(_,j)=>{
      let total=0n;const M0=M-i-j;
      for(let r=Math.max(0,M0-beta);r<=Math.min(alpha,M0);r++){
        const s=M0-r;
        total+=sg(i+r)*bin(alpha,r)*bin(beta,s)*fu[i][r]*fv[j][s];
      }
      return ru[i]*rv[j]*total;
    }));
    return Array.from({length:L+1},(_,w)=>{
      let total=0n;
      for(let k=w;k<=L;k++)for(let i=0;i<=w+e;i++)
        total+=sg(w+e-i)*bin(w+e,i)*bin(k,w)*array[i][k+e-i];
      return total;
    });
  });
}
for(let M=2;M<=limit+1;M++)for(let A=0;A<=M;A++){
  const references=Array.from({length:M+1},(_,sum)=>read(M,A,M,M+sum));
  for(let u0=0;u0<=M;u0++)for(let v0=0;v0<=M-u0;v0++){
    const q=M+u0+v0, test=read(M,A,M+u0,M+v0),ref=references[u0+v0];grid++;
    for(let h=0;h<3;h++)for(let j=0;j<test[h].length;j++){
      if((A===0||A===M)&&h<2)continue;
      check(test[h][j]===ref[h][j],"normalized polynomial constancy "+[M,A,u0,v0,h,j]);coefficients++;
    }
    if(A>0&&A<M){
      const B=M-A,fac=sg(A)*rise(q+2,M-1);
      for(let j=0;j<M;j++){
        const left=sg(j-A+1)*bin(B,j-A+1),right=sg(j-A)*bin(B-1,j-A);
        check(test[0][j]===fac*(BigInt(A)*left-BigInt(q+B+1)*right),'closed first c multiplier');
        check(test[1][j]===fac*(BigInt(q+A+1)*left-BigInt(B)*right),'closed second c multiplier');
        closedC+=2;
      }
    }
    check(test[2][M]===sg(M)*rise(q+2,M),"nonzero leading term");top++;
    for(let j=0;j<=M;j++){
      check(test[2][j]===sg(j)*rise(q+2,M)*bin(M-A,j-A),"closed syzygy multiplier");normalized++;
    }
  }
}
// Separate direct definition of the original Taylor dual, cross-multiplied by the exact G.
function rational(n,d=1n){if(d===0n)throw Error("zero denominator");let a=n<0n?-n:n,b=d;while(b)[a,b]=[b,a%b];return[n/(a||1n),d/(a||1n)];}
function add([n,d],[a,b]){return rational(n*b+a*d,d*b);}
function raw(U,V,q,N,h,x,y){
  let s=rational(0n);
  for(let r=0;r<=q;r++){
    const i=h+r,j=N-i;
    s=add(s,rational(sg(q-r)*bin(q,r)*bin(x,i)*bin(y,j),bin(U,i)*bin(V,j)));
  }
  return s;
}
let independent=0,seed=23038;
const pick=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)%n;};
for(let iter=0;iter<210;iter++){
  const M=2+pick(limit),A=1+pick(M-1), B=M-A,u=M+pick(8),v=M+pick(8),q=u+v-M;
  const U=q+A,V=q+B,x=U-u,y=V-v;
  const G=[sg(u)*fac(q)*fac(x)*fac(y),fac(U)*fac(V)],pred=read(M,A,u,v);
  for(let row=0;row<3;row++){
    const h=row===2?0:row,e=row===2?0:1,L=M-e, j=pick(L+1);
    let actual=rational(0n);
    for(let k=j;k<=L;k++)for(let i=0;i<=j+e;i++){
      const [n,d]=raw(U,V,q,q+e,h,x+i,y+k+e-i);
      actual=add(actual,rational(n*sg(j+e-i)*bin(j+e,i)*bin(k,j),d));
    }
    check(actual[0]*G[1]===actual[1]*G[0]*pred[row][j],"raw Taylor dual evaluation");
    independent++;
  }
}
console.log(JSON.stringify({limit,grid,coefficients,top,normalized,closedC,independent}));
{
const prime=65521, md=x=>(x%prime+prime)%prime;
const pow=(x,k)=>{let r=1;while(k){if(k&1)r=md(r*x);x=md(x*x);k>>=1;}return r;};
const inv=x=>pow(x,prime-2);
const choose=Array.from({length:70},(_,n)=>Array(n+1).fill(1));
for(let n=1;n<70;n++)for(let i=1;i<n;i++)choose[n][i]=md(choose[n-1][i-1]+choose[n-1][i]);
const C=(n,k)=>n>=0&&k>=0&&k<=n?choose[n][k]:0;
const sg=k=>k%2?-1:1;


function testLift(m,q,a,c,r0){
  const Lx=a-1,Ly=c,g=q+m+2,nY=Ly+2;
  const cells=Array.from({length:(Lx+2)*nY},(_,id)=>[Math.floor(id/nY),id%nY]);
  const n=cells.length,idx=(x,y)=>x*nY+y;
  const rows=k=>cells.filter(([x,y])=>x+y<=k);
  const support=lo=>cells.map(([x,y],id)=>(x+y<=lo||x<=Lx&&y<=Ly&&x+y>=g)?id:-1).filter(x=>x>=0);
  const zero=()=>Array(n).fill(0), amp=(A,B,c)=>{for(let i=0;i<A.length;i++) A[i]=md(A[i]+c*B[i]);};
  const jetMono=(x,y,R)=>R.map(([i,j])=>md(C(x,i)*C(y,j)));
  const jet=(w,R)=>{const res=Array(R.length).fill(0);for(let k=0;k<n;k++)if(w[k]) amp(res,jetMono(...cells[k],R),w[k]);return res;};
  function basis(lo,j){
    const R=rows(j), P=[];
    function reduce(r,w){for(const [k,v,c] of P)if(r[k]){const z=-r[k];amp(r,v,z);amp(w,c,z);}}
    for(const id of support(lo)){
      let r=jetMono(...cells[id],R),w=zero();w[id]=1;
      reduce(r,w);const k=r.findIndex(x=>x);
      if(k>=0){const invp=inv(r[k]);P.push([k,r.map(x=>md(x*invp)),w.map(x=>md(x*invp))]);}
    }
    return {R,P,reduce};
  }
  const BC=basis(q,q+1),BK=basis(q-1,q);
  check(BC.R.length-BC.P.length===2&&BK.R.length-BK.P.length===1,"direct jet cokernels");
  const fc=Array(70).fill(1);for(let i=1;i<70;i++)fc[i]=md(fc[i-1]*i);
  const x0=Lx-m-1,y0=Ly-q, d=q-m;
  const G=t=>md(sg(m+1+t)*md(fc[x0-t]*fc[y0+t]));
  const l0=G(0), r=md(r0);
  for(let t=1;t<d;t++){
    const Q=Array(d).fill(0);Q[t]=1;Q[0]=md(-G(t)*inv(l0));
    const cg=zero(),kg=zero();
    for(let h=0;h<d;h++)if(Q[h])for(let e=0;e<=m+1;e++)for(let i=0;i<=e;i++){
      const x=x0-h+i,y=y0+h+e-i,w=md(Q[h]*md(C(e,i)*md(pow(r,i)*pow(md(1-r),e-i))));
      kg[idx(x,y)]=md(kg[idx(x,y)]+w);
      if(e<=m){cg[idx(x+1,y)]=md(cg[idx(x+1,y)]+w);cg[idx(x,y+1)]=md(cg[idx(x,y+1)]-w);}
    }
    const CR=jet(cg,BC.R),KR=jet(kg,BK.R);BC.reduce(CR,cg);BK.reduce(KR,kg);
    check(!CR.some(Boolean)&&!KR.some(Boolean),"independent supported lift at larger gap");
    const mulx=w=>w.map((z,i)=>md(z-(cells[i][0]?w[i-nY]:0)));
    const muly=w=>w.map((z,i)=>md(z-(cells[i][1]?w[i-1]:0)));
    const v0=cg.map(z=>md(z*(1-r)));amp(v0,mulx(kg),1);
    const v1=cg.map(z=>md(z*r));amp(v1,muly(kg),-1);
    check(!jet(v0,BC.R).some(Boolean)&&!jet(v1,BC.R).some(Boolean),"split Taylor requirements");
    for(let i=0;i<n;i++){
      const [x,y]=cells[i];
      check(!v0[i]||x+y<=q||x+y>=g&&x<=Lx+1&&y<=Ly,"first split support");
      check(!v1[i]||x+y<=q||x+y>=g&&x<=Lx&&y<=Ly+1,"second split support");
      splitSlots+=2;
    }
    const lhs=mulx(cg).map(z=>md(z*r));amp(lhs,muly(cg),1-r);
    const rhs=muly(v0);amp(rhs,mulx(v1),1);
    check(lhs.every((z,i)=>z===rhs[i]),"actual M identity");
    lifts++;
  }
}
let lifts=0,splitSlots=0;
for(let m=1;m<=12;m++)for(const A of new Set([1,Math.floor((m+1)/2),m])) {
  const q=m+2+(m%4===0?1:0), a=q+A+1,c=q+m+1-A;
  for(const r of [0,1,2])testLift(m,q,a,c,r);
}
console.log(JSON.stringify({lifts,splitSlots}));
}

{
const p=65521,mod=x=>(x%p+p)%p,sg=i=>i%2?-1:1;
const power=(a,k)=>{let r=1;while(k){if(k&1)r=mod(r*a);a=mod(a*a);k>>=1;}return r;};
const inv=a=>power(a,p-2);
const c=Array.from({length:160},(_,n)=>Array(n+1).fill(1));for(let n=1;n<c.length;n++)for(let i=1;i<n;i++)c[n][i]=mod(c[n-1][i-1]+c[n-1][i]);
const B=(n,i)=>i>=0&&i<=n?c[n][i]:0;
const fac=Array(160).fill(1);for(let i=1;i<fac.length;i++)fac[i]=mod(fac[i-1]*i);
const dual=(q,U,V)=>{const w=Array.from({length:q+1},(_,i)=>mod(sg(q-i)*mod(B(q,i)*mod(inv(B(U,i))*inv(B(V,q-i))))));return(x,y)=>w.reduce((s,a,i)=>mod(s+mod(a*mod(B(x,i)*B(y,q-i)))),0);};
let recurrences=0, boundary=0, exactFormula=0;
for(let M=2;M<=23;M++)for(const A of new Set([1,Math.floor(M/2),M]))for(const rv of [0,1,2,3,-2]){
 const l=mod(rv),t=mod(1-l),x=M+1,y=M+2,q=x+y,U=q+A,V=q+M-A;
 const F=dual(q,U,V),E=dual(q,U-1,V+1),C=dual(q+1,U,V+1);
 const evalAt=f=>{let o=0;for(let k=0;k<=M;k++)for(let i=0;i<=k;i++)o=mod(o+mod(B(k,i)*mod(power(l,i)*power(t,k-i)))*f(x+i,y+k-i));return o;};
 const f=evalAt(F),e=evalAt(E);
 if(mod(mod(t*inv(V+1))*f)!==mod(mod(l*inv(U))*e))throw Error("nontrivial adjacent-cap recurrence");
 recurrences++;
 if(C(x,y)!==0)throw Error("low Taylor annihilation");
 boundary++;
 for(let i=0;i<=M+1;i++){if(C(x+i,y+M+1-i)!==0)throw Error("high Taylor annihilation");boundary++;}
 const u=U-x,G=mod(sg(u)*mod(fac[q]*mod(fac[x]*mod(fac[y]*mod(inv(fac[U])*inv(fac[V]))))));
 let rr=1;
 for(let i=0;i<M;i++)rr=mod(rr*(q+2+i));
 const f0=mod(sg(A)*mod(G*mod(rr*mod(power(l,A)*power(t,M-A)))));
 if(f!==f0)throw Error("all-gap syzygy factor, direct dual beyond characteristic-zero fixture grid");
 exactFormula++;
}
console.log(JSON.stringify({recurrences,boundary,exactFormula}));
}
