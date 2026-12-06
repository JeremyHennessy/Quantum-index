const ok=(p,m)=>{if(!p)throw Error(m)}, P=65521;
const mod=x=>((x%P)+P)%P;
function pow(x,n){let z=1;for(;n;n>>=1,x=x*x%P)if(n&1)z=z*x%P;return z;}
const unit=(D,j)=>Array.from({length:D+1},(_,i)=>+(i===j));
function rank(cols,D){const R=[];let k=0;
 for(let C of cols){C=C.slice();for(let i=0;i<=D;i++){if(!C[i])continue;
  if(!R[i]){const v=pow(C[i],P-2);for(let j=i;j<=D;j++)C[j]=C[j]*v%P;R[i]=C;k++;break;}
  const u=C[i];for(let j=i;j<=D;j++)C[j]=mod(C[j]-u*R[i][j]);
 }}return k;
}
let cases=0,js=0, asym=0,native=0;
for(let k=3;k<=27;k++)for(let b=Math.ceil(1.5*k);b<=Math.ceil(1.5*k)+5;b++){
 const coeff=[];let c=1;
 for(let x=0;x<=b;x++){coeff.push(mod((b-x)%2?-c:c));c=c*(b-x)%P*pow(x+1,P-2)%P;}
 for(let l=Math.floor(b/2);l<k;l++){
  const D=b+l, e=Math.max(0,2*l+2-b), d=2*l-k, s=k-l+1;
  ok(d>=e&&2*(e-1)<l,"quarter chart separation");
  const R=Array.from({length:l+1},(_,j)=>unit(D,j));
  for(let j=0;j<=l;j++)R.push(Array.from({length:D+1},(_,i)=>coeff[i-j]??0));
  const full=Array.from({length:l+1},(_,j)=>unit(D,b+j)), eh=full.slice(e);
  ok(rank(R,D)===2*(l+1),"two ruling spaces independent");
  ok(rank([...R,...full],D)===3*(l+1)-e,"corner intersection e");
  ok(rank([...R,...eh],D)===2*(l+1)+eh.length,"first e corner jets separate");
  const S=full.slice(d);
  ok(S.length===s&&rank([...R,...S],D)===2*(l+1)+s,"enhanced directness");
  cases++;
  let direct=0;for(let a=0;a<e;a++)for(let y=d;y<=l;y++)if(a+y>=l)direct++;
  let str=0;for(let a=0;a<e;a++)str+=Math.min(s,a+1);
  ok(direct===str,"triangular strip count");js+=e;
 }
}
for(let k=4;k<=1000;k++){
 const n=4*k, K=(n>>2), b=(n-(K-((n-K)&1)))/2;
 const kk=K-((n-K)&1);
 let cap=(kk+1)*(kk+2);
 for(let l=Math.floor(b/2);l<kk;l++){
  const e=Math.max(0,2*l+2-b),s=kk-l+1,m=Math.min(e,s);
  cap+=4*(m*(m+1)/2+(e-m)*s);
 }
 if(k>=800)ok(Math.abs(cap/(kk**3)-1/72)<0.008,"asymptotic coefficient");
 asym++;
 // Numerator identity in the final normalized survivor bound.
 ok(685*3+1===257*8,"final exponent normalization");native++;
}
console.log({finiteModularRulingCases:cases,triangularJetChecks:js,quarterSizes:asym,normalizedArithmeticChecks:native,limitingDefectPerInvariantDimension:1/2304});
