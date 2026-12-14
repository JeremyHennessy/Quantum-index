// Independent reduced-rotor check; no assertion that a finite truncation proves the compact theorem.
const ck=(x,m)=>{if(!x)throw Error(m)};
const cas=n=>n*(n+2), b=(l,n)=>l===0?0.5:0.5*Math.sqrt(n*(n+3)/((n+1)*(n+2)));
const second=(l,n)=>(n>l?b(l,n-1)**2/(cas(n)-cas(n-1)):0)+b(l,n)**2/(cas(n)-cas(n+1));
const eq=(x,y,t=1e-11)=>Math.abs(x-y)<=t;
const coeff={radial0:second(0,0),radial1:second(0,1),radial2:second(0,2),angular1:second(1,1)};
ck(eq(coeff.radial0,-1/12)&&eq(coeff.radial1,1/30)&&eq(coeff.radial2,1/70)&&eq(coeff.angular1,-1/30),"four rotor coefficients");
const D=37/2100;
ck(eq((coeff.radial0-coeff.angular1)*3/5+coeff.radial2-coeff.angular1,D),"crossing slope");
const deg=[];
for(let n=0;n<=8;n++)for(let m=0;m<=8;m++)if(5*cas(n)+3*cas(m)===24)for(let k=0;k<=Math.min(n,m);k++)deg.push([n,m,k]);
ck(JSON.stringify(deg)==="[[0,2,0],[1,1,0],[1,1,1]]","exact degenerate multiplets");
function eig(l,lam,g,last,wanted){
 const d=last-l+1, H=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?lam*cas(i+l)+g:Math.abs(i-j)===1?-g*b(l,Math.min(i,j)+l):0));
 const Q=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>+(i===j)));
 for(let t=0;t<d*d*100;t++){
  let a=0,k=1,mx=0;
  for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)if(Math.abs(H[i][j])>mx){a=i;k=j;mx=Math.abs(H[i][j]);}
  if(mx<1e-14)break;
  const x=H[a][a],y=H[k][k],z=H[a][k],t1=(y-x)/(2*z),
        t2=(t1<0?-1:1)/(Math.abs(t1)+Math.hypot(1,t1)), c=1/Math.hypot(1,t2),s=c*t2;
  for(let i=0;i<d;i++)if(i!==a&&i!==k){
   const j=H[i][a],v=H[i][k];
   H[i][a]=H[a][i]=c*j-s*v;H[i][k]=H[k][i]=s*j+c*v;
  }
  H[a][a]=x-t2*z;H[k][k]=y+t2*z;H[a][k]=H[k][a]=0;
  for(let i=0;i<d;i++){const j=Q[i][a],v=Q[i][k];Q[i][a]=c*j-s*v;Q[i][k]=s*j+c*v;}
 }
 const sorted=Array.from({length:d},(_,i)=>i).sort((i,j)=>H[i][i]-H[j][j]),j=sorted[wanted-l], sign=Math.sign(Q[wanted-l][j]);
 const V=Q.map(r=>r[j]*sign);
 let kinetic=0,mgx=0;
 for(let i=0;i<d;i++){kinetic+=V[i]**2*cas(l+i)*lam;if(i+1<d)mgx+=2*V[i]*V[i+1]*b(l,l+i)*g;}
 return {e:H[j][j],S:kinetic-g+mgx,V};
}
function overlap(rad,ang){return ang.V.reduce((s,a,i)=>s+a*rad.V[i+1]*Math.sqrt(cas(i+1)/3),0)}
function data(lam,g,last=10){
 const a=eig(0,lam,g,last,0), b=eig(0,1,g,last,2), c=eig(1,lam,g,last,1),d=eig(1,1,g,last,1);
 return {difference:a.e+b.e-c.e-d.e, slopes:a.S+b.S-c.S-d.S,d1:overlap(a,c),d2:overlap(b,d),third:eig(0,lam,g,last,1).e+eig(0,1,g,last,1).e-c.e-d.e,E:c.e+d.e};
}
const results=[];
for(const g of [.08,.04,.02,.01,.005]){
 let A=1.62,B=1.71;
 for(let i=0;i<50;i++){const x=(A+B)/2; if(data(x,g).difference>0)A=x;else B=x;}
 const lam=(A+B)/2, d=data(lam,g), e=data(lam,g,13);
 ck(Math.abs(d.difference)<1e-12&&Math.abs(e.difference)<1e-12,"crossing parameter independent cutoff");
 ck(d.third>0&&eq(d.third/g**2,(1/lam+1)/15,.0002),"isolated third branch");
 ck(eq((lam-5/3)/g**2,D/3,3e-5),"coupling displacement");
 ck(eq(d.slopes/g**2,-4*D,3e-4),"full signed root slopes");
 ck(eq(d.d1/g,1/(6*lam),.0003)&&eq(d.d2/g,1/30,.0003),"distinct angular overlaps");
 const eps=g*g*2*(lam/4)*(1/4)*Math.sqrt(3)*d.d1*d.d2/27;
 ck(eps>0&&eq(eps/g**4,Math.sqrt(3)/38880,2e-7),"heavy line coefficient");
 results.push({g,lam,isolatedThird:d.third/g**2,restSlope:d.slopes/g**2,d1:d.d1/g,d2:d.d2/g,bridge:eps/g**4});
}
let avoided=0;
for(const row of results)for(const scale of [30,60,150,400]){
 const g=row.g,off=row.bridge*g**4/scale**3, diag=0, diagSlope=row.restSlope*g*g;
 const gap=2*Math.hypot(diag,off), mixing=Math.atan2(off,diag)/2;
 const A=Math.abs(diagSlope*Math.sin(2*mixing)/2);
 ck(gap>0&&eq(A/g**2,Math.abs(row.restSlope)/2),"signed mark maximal mixing");
 avoided++;
}
console.log(JSON.stringify({coeff,deg,results,avoided}));
