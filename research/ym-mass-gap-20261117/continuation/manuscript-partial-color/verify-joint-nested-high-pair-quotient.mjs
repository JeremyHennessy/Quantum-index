// Independent finite checks of the opposite-matchings and fifth-jet argument.
import assert from "node:assert/strict";
const mons=d=>Array.from({length:d+1},(_,a)=>Array.from({length:d-a+1},(_,b)=>[a,b])).flat();
const dim=d=>(d+1)*(d+2)/2;
const M=[[1,0,0],[0,1,0],[0,0,1],[-1,1,1],[-1,0,1]];
let matrices=0, rows=0, spins=0, supports=0, coords=0;
const norm=(v,P)=>((v%P)+P)%P;
function inv(x,P){let y=1,e=P-2;while(e){if(e&1)y=y*x%P;x=x*x%P;e>>=1;}return y;}
function homogeneousPower(form,p,P){
 let W=new Map([["0,0",1]]);
 for(let k=1;k<=p;k++){
  let V=new Map();
  for(const [key,c] of W){const [a,b]=key.split(",").map(Number);
   for(let t=0;t<3;t++)if(form[t]){
    const slot=[a+(t===0?1:0),b+(t===1?1:0)].join(",");
    V.set(slot,norm((V.get(slot)||0)+c*form[t],P));
   }
  }
  W=V;
 }
 return [...W].map(([k,c])=>[...k.split(",").map(Number),c]);
}
function rank(d,group,P){
 const mon=mons(d),index=new Map(mon.map((ab,i)=>[ab.join(","),i]));
 const piv=new Map();
 for(const [form,p] of group){
  const e=homogeneousPower(form,p,P);
  for(const [a,b] of mons(d-p)){
   rows++;
   const v=new Int32Array(mon.length);
   for(const [j,k,c] of e)v[index.get([j+a,k+b].join(","))]=c;
   for(let i=0;i<v.length;i++)if(v[i]){
    const w=piv.get(i),factor=v[i];
    if(!w){const D=inv(factor,P);for(let j=i;j<v.length;j++)v[j]=v[j]*D%P;piv.set(i,v);break;}
    for(let j=i;j<v.length;j++)v[j]=norm(v[j]-factor*w[j],P);
   }
  }
 }
 matrices++;return piv.size;
}
for(const P of [1009,65521])for(let p=2;p<=10;p++){
 for(let d=p;d<=2*p-2;d++){
  const alpha=d-p,cut=M.slice(0,4).map(L=>[L,p]);
  assert.equal(rank(d,cut,P),4*dim(alpha));
  for(const L of new Set([2*(alpha+1),d,Math.floor((d+2*(alpha+1))/2)])){
   assert.ok(L<=d);
   assert.equal(rank(d,[...cut,[M[4],L]],P),4*dim(alpha)+dim(d-L));
  }
 }
 assert.equal(rank(2*p-1,M.slice(0,4).map(L=>[L,p]),P),dim(2*p-1));
}
for(let k=1;k<=25;k++){
 const n=8*k;let aggregate=0;
 for(let s=4*k+2;s<=2*n;s+=2){
  const D=(2*n-s)/2;let count=0;
  for(let r=0;r<=2*k;r+=2)for(let t=0;t<=2*n;t+=2)if(Math.abs(r-t)<=s&&s<=r+t)count++;
  const compact=Array.from({length:k+1},(_,i)=>i+Math.min(i,D)+1).reduce((a,b)=>a+b,0);
  assert.equal(count,compact);if(s>10*k)aggregate+=4*count;spins++;
 }
 assert.equal(aggregate,2*k*(k+1)*(17*k+16)/3);spins++;
}
for(const q of [10,20,50,100,1000]){
 const m=20*q,h=q/10,n=32*m,p=28*m,R=2*m+q+2*h,L=19*m+q-h;
 assert.ok(2*n-2*R>n+8*m&&n+R<=2*p-2&&L>=2*(n+R-p+1));supports+=3;
 for(const delta of [-m,-m+1,-1,0,1,m-1,m])for(const t of [0,h])for(const j of [0,h]){
  assert.ok(20*m+q-h+t+j-delta>=L);supports++;
  for(let u=0;u<=q;u+=q/10)for(let v=0;v<=q-u;v+=q/10){
   const degreeU=u+(2*h-t-j)+t+j,degreeY=v+(2*h-t-j)+t;
   assert.ok(degreeU<=q+2*h&&degreeY<=q+2*h);supports++;
  }
  for(let a=0;a<=q;a+=q/10)for(let g=0;g<=q-a;g+=q/10){
   const u=17*m+q-delta-a,v=8*m+delta-g;
   assert.ok(u>=16*m&&v>=7*m-q&&u-16*m+2*h<=R&&7*m-q>q+2*h);supports++;
  }
 }
}
for(let s=2;s<=18;s++)for(let t=2;t<=18;t++)if(t!==s){
 const Wnum=s*(1-t),Wden=t-s;
 const tNumerator=s*(Wnum+Wden),tDenominator=Wnum+s*Wden;
 assert.notEqual(tDenominator,0);assert.equal(t*tDenominator,tNumerator);coords++;
}
console.log(JSON.stringify({modular_rank_cases:matrices,independent_monomial_rows:rows,clebsch_gordan_checks:spins,exact_support_margins:supports,independent_chart_inverse:coords}));
