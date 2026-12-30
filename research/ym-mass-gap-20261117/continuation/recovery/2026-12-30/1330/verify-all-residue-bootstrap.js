
let checks=0,cases=0,immediate=0,boot=0;
function ck(x){if(!x)throw Error("fail "+checks);checks++}
for(let q=13;q<=110;q++)for(let h=0;h<=7;h++)for(let j=0;j<=q;j++)for(let t=0;t<=2*q+1;t++){
 const n=8*q+h,r=q+1,E=n-3*r,L=n-5*r,La=2*q+1-t+j,ell=La-L,d=n-j-6*r,initial=Math.max(0,-ell),lo=Math.max(0,ell),hi=ell+Math.floor(L/2);
 cases++;ck(d-ell>=1);ck(La>=0);ck(d>0);
 if(2*initial>L){immediate++;ck(hi<lo);continue;}
 ck(lo<=hi);ck(hi<=La);ck(2*hi<=n-4*r+j);ck(d<=E-(r-j+hi)+1);
 for(let l of [lo,hi,Math.max(lo,Math.min(hi,d))]){
  let k=l-ell,Amin=r-j+l,N=E-Amin+1;
  ck(k>=0&&2*k<=L);ck(La-l>=0&&La-l<=L);ck(Math.min(N,d+k)>=l+1);ck(d<=N);ck(Amin+r+j-l>=2*r);
  ck(d===L-2*j+l-Amin);boot++;
 }
 ck(2*(hi-ell+1)>L);
}
console.log("PASS",checks,"assertions",cases,"all-residue j,t parameter cases",immediate,"degree-immediate",boot,"bootstrap endpoint checks")
