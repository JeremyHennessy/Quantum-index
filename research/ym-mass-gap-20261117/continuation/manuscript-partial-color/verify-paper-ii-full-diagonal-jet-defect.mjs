// Exact rational and independent modular elimination on the same explicit chart presentation; original physical lower check separate.
const modPiece = (()=>{
const P=32749;
const mod=x=>(x%P+P)%P;
const inv=x=>{let z=1,k=P-2;while(k){if(k%2)z=z*x%P;x=x*x%P;k>>=1}return z};
const choose=(n,k)=>{if(k<0||k>n)return 0;let ans=1;for(let j=1;j<=k;j++)ans=ans*(n+1-j)/j;return ans};
const mn=d=>{const a=[];for(let v=0;v<=d;v++)for(let w=0;w<=d-v;w++)a.push([v,w,d-v-w]);return a};
function piece(s,h,e,f,d){
 const L=4*s-1,ks=Array.from({length:3*s},(_,i)=>s+i),g=h===1?ks.map(k=>[k]):ks.flatMap(k=>ks.map(l=>[k,l]));
 const w=ix=>g[ix].reduce((sum,k)=>sum+L-k,0), rows=g.map((_,ix)=>mn(d-w(ix)));let map=new Map(),N=0;
 for(let i=0;i<g.length;i++)for(let m of rows[i])map.set(i+":"+m,N++);
 let piv=Array(N),R=0;
 const put=a=>{let j=0;while(j<N){if(!a[j]){++j;continue}if(piv[j]){let p=piv[j],b=a[j];for(let i=j;i<N;i++)a[i]=mod(a[i]-b*p[i]);++j;}else{let b=inv(a[j]);if(b*a[j]%P!==1)throw Error("inv");for(let i=j;i<N;i++)a[i]=a[i]*b%P;piv[j]=a;R++;return;}}};
 for(let axis=0;axis<h;axis++)for(let k0 of (h===1?[0]:ks))for(let alpha=0;alpha<3;alpha++)for(let j=0;j<s;j++){
   const wj=L-j+(h===1?0:L-k0);
   for(let m of mn(d-wj)){let a=new Int32Array(N);
     for(let [B,k] of ks.entries()){let ix=h===1?B:axis===0?B*ks.length+(k0-s):(k0-s)*ks.length+B;let c=choose(k,j),v=k-j;
       let terms=alpha===0?[[v,0,c]]:alpha===1?[[0,0,c]]:Array.from({length:v+1},(_,l)=>[0,l,c*choose(v,l)]);
       for(let [u,l,t] of terms){let idx=map.get(ix+":"+[m[0]+u,m[1]+l,m[2]+v-u-l]);if(idx===undefined)throw Error("grading");a[idx]=mod(a[idx]+t);}
     }put(a);
   }
 }
 const R0=R,base=piv.slice();
 const coll=(a,b)=>{for(let i=0;i<g.length;i++)for(let m of mn(d-w(i)-a-b)){let ar=new Int32Array(N),idx=map.get(i+":"+[m[0]+a,m[1]+b,m[2]]);if(idx===undefined)throw Error("col");ar[idx]=1;put(ar);}};
 coll(e,0);let Rx=R;coll(0,f);let Rxy=R;piv=base.slice();R=R0;coll(0,f);let Ry=R;piv=base.slice();R=R0;coll(e,f);let Rp=R;
 return {dim:Rx+Ry-Rxy-Rp,N,R0,Rx,Ry,Rxy,Rp};
}
return piece;})();
const exactPiece = (()=>{
const P=32749;
const mod=x=>(x%P+P)%P;
const inv=x=>{let z=1,k=P-2;while(k){if(k%2)z=z*x%P;x=x*x%P;k>>=1}return z};
const choose=(n,k)=>{if(k<0||k>n)return 0;let ans=1;for(let j=1;j<=k;j++)ans=ans*(n+1-j)/j;return ans};
const mn=d=>{const a=[];for(let v=0;v<=d;v++)for(let w=0;w<=d-v;w++)a.push([v,w,d-v-w]);return a};
function piece(s,h,e,f,d){
 const L=4*s-1,ks=Array.from({length:3*s},(_,i)=>s+i),g=h===1?ks.map(k=>[k]):ks.flatMap(k=>ks.map(l=>[k,l]));
 const w=ix=>g[ix].reduce((sum,k)=>sum+L-k,0), rows=g.map((_,ix)=>mn(d-w(ix)));let map=new Map(),N=0;
 for(let i=0;i<g.length;i++)for(let m of rows[i])map.set(i+":"+m,N++);
 let piv=Array(N),R=0;
 const abs=x=>x<0n?-x:x, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a};
 const simplify=m=>{let g=0n;for(let t of m.values()){g=gcd(g,t);if(g===1n)return}if(g>1n)for(let [k,x] of m)m.set(k,x/g)};
 const put=a=>{while(a.size){let j=N;for(let i of a.keys())if(i<j)j=i;
   let b=a.get(j), p=piv[j];
   if(!p){simplify(a);piv[j]=a;R++;return} 
   let c=p.get(j), g=gcd(b,c), B=b/g,C=c/g;
   if(C!==1n)for(let [i,x] of a)a.set(i,x*C);
   for(let [i,x] of p){let u=(a.get(i)||0n)-B*x;if(u)a.set(i,u);else a.delete(i)}
   simplify(a);
 }};
 for(let axis=0;axis<h;axis++)for(let k0 of (h===1?[0]:ks))for(let alpha=0;alpha<3;alpha++)for(let j=0;j<s;j++){
   const wj=L-j+(h===1?0:L-k0);
   for(let m of mn(d-wj)){let a=new Map();
     for(let [B,k] of ks.entries()){let ix=h===1?B:axis===0?B*ks.length+(k0-s):(k0-s)*ks.length+B;let c=choose(k,j),v=k-j;
       let terms=alpha===0?[[v,0,c]]:alpha===1?[[0,0,c]]:Array.from({length:v+1},(_,l)=>[0,l,c*choose(v,l)]);
       for(let [u,l,t] of terms){let idx=map.get(ix+":"+[m[0]+u,m[1]+l,m[2]+v-u-l]);if(idx===undefined)throw Error("grading");a.set(idx,(a.get(idx)||0n)+BigInt(t));}
     }put(a);
   }
 }
 const R0=R,base=piv.slice();
 const coll=(a,b)=>{for(let i=0;i<g.length;i++)for(let m of mn(d-w(i)-a-b)){let ar=new Map(),idx=map.get(i+":"+[m[0]+a,m[1]+b,m[2]]);if(idx===undefined)throw Error("col");ar.set(idx,1n);put(ar);}};
 coll(e,0);let Rx=R;coll(0,f);let Rxy=R;piv=base.slice();R=R0;coll(0,f);let Ry=R;piv=base.slice();R=R0;coll(e,f);let Rp=R;
 return {dim:Rx+Ry-Rxy-Rp,N,R0,Rx,Ry,Rxy,Rp};
}
return piece;})();
const cases=[[[1,1,2,3,5],[0,46,18,32,27,40,19]],[[1,2,2,3,5],[1,96,54,75,67,86,55]],[[1,2,5,5,11],[3,501,423,460,460,489,428]],[[1,2,8,8,14],[4,825,729,766,766,799,729]],[[1,2,4,4,8],[4,258,198,225,225,247,199]],[[1,2,4,4,10],[1,411,339,376,376,401,350]],[[2,2,2,2,11],[1,1113,534,920,920,1075,764]]];
for(const [args,expected] of cases){
 const result=Object.values(exactPiece(...args)),other=Object.values(modPiece(...args));
 if(JSON.stringify(result)!==JSON.stringify(expected)||JSON.stringify(result)!==JSON.stringify(other))throw Error("chart rank discrepancy "+args);
}
// Independent small integer tests of each least-valuation confluent minor.
const falling=(n,k)=>{let x=1n;for(let j=0;j<k;j++)x*=BigInt(n-j);return x};
const fact=n=>falling(n,n),bin=(n,k)=>falling(n,k)/fact(k);
function determinant(M){let A=M.map(r=>r.slice()),den=1n;
 for(let k=0;k<A.length-1;k++){
  const p=A[k][k];if(!p)throw Error("unexpected zero leading minor");
  for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){const v=A[i][j]*p-A[i][k]*A[k][j];if(v%den!==0n)throw Error("inexact");A[i][j]=v/den}
  den=p;
 }return A.at(-1).at(-1);
}
let crt=0;
for(let s=1;s<=12;s++)for(let h=1;h<=s;h++){
 const matrix=Array.from({length:h},(_,r)=>Array.from({length:h},(_,k)=>bin(s+k,s-1-r)));
 let raw=determinant(matrix),scale=1n,expected=1n;
 for(let k=0;k<h;k++){scale*=fact(s-1-k);expected*=falling(s+k,s-h)*fact(k)}
 if((raw<0n?-raw:raw)*scale!==expected||1+(h-1)+(h-1)!==2*h-1)throw Error("CRT minor");
 crt++;
}
const physical48=(()=>{
const ck=(value,label)=>{if(!value)throw Error(label)};
// Source-independent standard-web generation by closing last-open endpoints.
const P=32749, mm=x=>(x%P+P)%P;
const inv=x=>{let z=1,k=P-2;while(k>0){if(k%2)z=z*x%P;x=x*x%P;k>>=1;}return z;};
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);const edge=(a,b)=>E.findIndex(([i,j])=>i===a&&j===b);
function webs(deg){
 const out=[];const N=deg.reduce((a,x)=>a+x,0);if(N%2)return out;
 function go(i,stack,w){
  if(i===6){if(stack.length===0)out.push(w);return;}
  for(let k=0;k<=Math.min(deg[i],stack.length);k++){
   const ww=w.slice(),s=stack.slice();
   for(let j=0;j<k;j++)ww[edge(s.pop(),i)]++;
   for(let j=k;j<deg[i];j++)s.push(i);
   if(s.length<=deg.slice(i+1).reduce((a,x)=>a+x,0))go(i+1,s,ww);
  }
 }
 go(0,[],new Uint8Array(E.length));return out;
}
function full(n,q){
 let z=227+17*n;const rnd=()=>{z=(z*48271)%2147483647;return z%P;};
 const m=n-q, dim=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,D=((q+1)**3+q+1)/2;
 const ub=11*dim-23*J+5*D, K=ub+23;
 const evals=Array.from({length:K},()=>{let t=[[1,0],[0,1],[1,1],[1,rnd()],[1,rnd()],[1,rnd()]];
  return E.map(([a,b])=>{const v=mm(t[a][0]*t[b][1]-t[a][1]*t[b][0]),out=[1];for(let i=1;i<=n;i++)out.push(out.at(-1)*v%P);return out;});
 });
 const ps=[0,1].flatMap(a=>[2,3,4,5].map(b=>edge(a,b))).concat(edge(2,3),edge(4,5),edge(0,1));
 const piv=[];
 for(const cut of ps){
   const [a,b]=E[cut],d=Array(6).fill(n);d[a]-=m;d[b]-=m;
   const pack=webs(d);ck(pack.length===dim,"true spanning bracket columns per cut");
   for(const e of pack){e[cut]+=m;const use=Array.from(e.entries()).filter(x=>x[1]);const col=Int32Array.from(evals,row=>{let prod=1;for(const [j,p] of use)prod=prod*row[j][p]%P;return prod;});
    for(let i=0;i<K;i++){
      if(!col[i])continue;
      const v=col[i];
      if(piv[i]){const b=piv[i];for(let j=i;j<K;j++)col[j]=mm(col[j]-v*b[j]);}
      else{const r=inv(v);ck(r*v%P===1,"prime inverse");for(let j=i;j<K;j++)col[j]=col[j]*r%P;piv[i]=col;break;}
    }
   }
 }
 const got=piv.filter(Boolean).length;ck(got===ub,"exact lower equals independent analytic upper");return [n,q,got,K];
}

 // Polynomial evaluations of original six-slot columns, no local module ranks used.
 return full(5,0);
})();
if(JSON.stringify(physical48)!=="[5,0,48,71]")throw Error("physical n=5 lower rank");
console.log(JSON.stringify({integerConfluentMinors:crt,chartCases:cases,originalPhysical:physical48,scope:"local homogeneous chart defect is not the original physical multigrade"}));
