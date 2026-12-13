// Exact integers for Schur minors; prime-field diagnostics for the separate Hermite and pole steps.
let minors=0, fiber=0, residues=0, recovers=0, nearPole=0, ranges=0;
const ck=(ok,m)=>{if(!ok)throw Error(m);};
const bin=(n,k)=>{if(k<0||k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x;};
function bareiss(A){
  A=A.map(r=>[...r]);const n=A.length;let den=1n,sg=1n;
  for(let i=0;i<n-1;i++){
    let j=i;while(j<n&&!A[j][i])j++;if(j===n)return 0n;
    if(j!==i){[A[i],A[j]]=[A[j],A[i]];sg=-sg;}
    const pivot=A[i][i];
    for(let r=i+1;r<n;r++)for(let c=i+1;c<n;c++){const z=pivot*A[r][c]-A[r][i]*A[i][c];ck(z%den===0n,"Bareiss");A[r][c]=z/den;}
    for(let r=i+1;r<n;r++)A[r][i]=0n;
    den=pivot;
  }
  return sg*A[n-1][n-1];
}
for(let qi=0;qi<=24;qi++)for(let sj=1;sj<=22;sj++)for(let d=0;d<=Math.min(qi,sj-1);d++){
  const dim=d+1,w=qi-d,A=Array.from({length:dim},(_,u)=>Array.from({length:dim},(_,r)=>{
    const k=qi-u-r; return (k%2?-1n:1n)*bin(sj+k-1,k);
  }));
  const det=bareiss(A);let num=1n,den=1n;
  for(let i=1;i<=dim;i++)for(let j=dim+1;j<=sj;j++){num*=BigInt(w+j-i);den*=BigInt(j-i);}
  ck(det!==0n&&(det<0n?-det:det)*den===num,"Schur rectangle vs exact signed minor");
  minors++;
}
const P=65521,M=x=>(x%P+P)%P;
const pow=(x,a)=>{let y=1;x=M(x);while(a){if(a%2)y=M(y*x);x=M(x*x);a=Math.floor(a/2);}return y;};
const inv=x=>{ck(M(x)!==0,"nonunit");return pow(x,P-2);};
const B=(n,k)=>Number(bin(n,k)%BigInt(P));
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const conv=(a,b,q)=>seq(q+1,k=>M(seq(k+1,j=>(a[j]??0)*(b[k-j]??0)).reduce((x,y)=>x+y,0)));
const expDen=(del,s,q)=>seq(q+1,r=>M((r%2?-1:1)*M(B(s+r-1,r)*pow(inv(del),s+r))));
function addRank(rows){
 let n=0;rows=rows.map(r=>r.map(M));for(let j=0;j<rows[0].length&&n<rows.length;j++){
   let i=n;while(i<rows.length&&!rows[i][j])i++;if(i===rows.length)continue;
   [rows[n],rows[i]]=[rows[i],rows[n]];
   const a=inv(rows[n][j]);
   for(let k=n+1;k<rows.length;k++){const v=M(a*rows[k][j]);if(v)for(let l=j;l<rows[k].length;l++)rows[k][l]=M(rows[k][l]-v*rows[n][l]);}n++;
 }return n;
}
let seed=711727;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return 1+seed%(P-1);};
for(let k=3;k<=5;k++)for(let q=1;q<=12;q++)for(let d=0;d<=q;d++){
  const s=seq(k,i=>q+1+((i+q+d)%3)),n=s.reduce((a,b)=>a+b,0)-d-2;
  const t=seq(k,i=>19*i*i+11*i-3);
  const R=seq(k,i=>seq(s[i],u=>seq(n+1,b=>b>=u?M(B(n-u,b-u)*pow(-t[i],b-u)):0))).flat();
  ck(addRank(R)===n+1,"independent binary image rank");fiber++;
  const G=seq(k,i=>t.reduce((z,tj,j)=>i===j?z:conv(z,expDen(t[i]-tj,s[j],s[i]-1),s[i]-1),[1]));
  const all=seq(d+1,x=>seq(n+1,()=>0));
  for(let e=0;e<=d;e++)for(let i=0;i<k;i++){
    const qi=s[i]-1,N=seq(qi+1,j=>j<=e?M(B(e,j)*pow(t[i],e-j)):0), A=conv(N,G[i],qi);
    for(let u=0;u<=qi;u++){
      const sc=M((u%2?-1:1)*M(B(n,u)*A[qi-u]));
      for(let b=u;b<=n;b++)all[e][b]=M(all[e][b]+M(sc*M(B(n-u,b-u)*pow(-t[i],b-u))));
    }residues++;
    // Recover the full N jet by the triangular bottom block, independent of the zero sum.
    const X=seq(d+1,()=>0), g0=inv(G[i][0]);
    for(let l=0;l<=d;l++)X[l]=M((A[l]-seq(l,j=>M(X[j]*G[i][l-j])).reduce((a,b)=>a+b,0))*g0);
    ck(X.every((x,j)=>x===N[j]),"jet recovery at bottom of physical bracket basis");
    recovers++;
  }
  ck(all.every(r=>r.every(z=>!z)),"raw residue coefficients sum to zero");
}
for(let d=0;d<=9;d++)for(let r=0;r<=d;r++){
 const qi=d+3,sj=d+4,ex=sj+qi-d, t0=37,t1=61;
 for(const h of [1,2,3,5,8,13]){
  const N=seq(d+1,i=>i===r?pow(h,ex-r-1):0);
  const E=conv(expDen(t0,2,qi),expDen(t1,3,qi),qi);
  const cr=seq(qi+1,l=>M(seq(l+1,j=>M((j%2?-1:1)*M(B(sj+j-1,j)*M(E[l-j]*pow(h,l-j))))).reduce((a,b)=>a+b,0)));
  for(let u=0;u<=d;u++){
   const c=M(seq(d+1,i=>qi-u-i>=0?M(cr[qi-u-i]*M(pow(h,i)*N[i])):0).reduce((a,b)=>a+b,0));
   const raw=conv(conv(N,expDen(h,sj,qi),qi),E,qi)[qi-u];
   ck(c===M(raw*pow(h,sj+qi-u)),"normalized collision expansion matches raw two-pole Laurent value");
   if(h===1)ck(ex-r-1>=0,"admissible jet monomial");nearPole++;
  }
 }
}
for(let k=4;k<=5;k++)for(let q=1;q<=400;q++){
 const d=Math.floor(((k-3)*q-1)/(2*k-3));
 if(d<0)continue;
 const n=k*(q+1)-d-2;
 ck(d<=q&&n>2*q&&(k-1)*(2*q+1-2*d)>n+q+1,"equal physical obstruction at last certified residue degree");
 ck((k-3)*q-(2*k-3)*(d+1)<=0,"strict boundary");ranges++;
}
console.log(JSON.stringify({minors,fiber,residues,recovers,nearPole,ranges}));
