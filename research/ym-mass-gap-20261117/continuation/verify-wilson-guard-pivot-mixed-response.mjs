import assert from 'node:assert/strict';
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const idx=p=>perms.findIndex(q=>p.every((v,i)=>q[i]===v));
const table=perms.map(p=>perms.map(q=>idx(q.map(j=>p[j]))));
const inv=table.map(r=>r.indexOf(0)); const M=21n;
const zero=()=>Array(6).fill(0n),unit=[1n,0n,0n,0n,0n,0n];
const abs=x=>x<0n?-x:x;
const sum=v=>v.reduce((a,b)=>a+b,0n),one=v=>sum(v.map(abs));
const sup=v=>v.map(abs).reduce((a,b)=>a>b?a:b,0n);
const convolution=(a,b)=>{let c=zero();for(let i=0;i<6;i++)for(let j=0;j<6;j++)c[table[i][j]]+=a[i]*b[j];return c;};
const product=a=>a.reduce(convolution,unit);
const central=[13n,2n,2n,1n,1n,2n];
const moved=(g,a)=>{const b=zero();for(let i=0;i<6;i++)b[table[i][g]]=a[i];return b;};
let config=0,enumerated=0,termChecks=0;
for(let k=3;k<=5;k++)for(let v=0;v<12;v++){
 const center=[], P=[],D=[],E=[],J=[],sx=[],sy=[],mx=[],my=[],cxy=[];
 for(let i=0;i<k;i++){
   const p=moved((v+2*i)%6,central);
   const reverse=(v+i)%2===0;
   const pp=reverse?inv.map(j=>p[j]):p;
   const a=pp.map((_,j)=>BigInt((v+7*i+3*j)%11-5));
   const b=pp.map((_,j)=>BigInt((2*v+5*i+7*j)%13-6));
   const A=sum(a.map((z,j)=>z*pp[j])),B=sum(b.map((z,j)=>z*pp[j]));
   const C=M*sum(a.map((z,j)=>z*b[j]*pp[j]))-A*B;
   P.push(pp);sx.push(a);sy.push(b);mx.push(A);my.push(B);cxy.push(C);
   D.push(pp.map((z,j)=>z*(M*a[j]-A)));
   E.push(pp.map((z,j)=>z*(M*b[j]-B)));
   J.push(pp.map((z,j)=>z*((M*a[j]-A)*(M*b[j]-B)-C)));
   center.push(central);
   for(const signed of [D[i],E[i],J[i]])assert.equal(sum(signed),0n);
 }
 const first=zero(),second=zero();
 for(let i=0;i<k;i++) for(let j=-1;j<k;j++){
   const factors=P.map((p,l)=>l===i?(i===j?J[l]:D[l]):l===j?E[l]:p);
   const t=product(factors),dirty=j>=0&&j!==i?2:1;
   const prefix=product(center.slice(0,k-dirty)).map(a=>6n*a-M**BigInt(k-dirty));
   const signedNorm=(i===j?one(J[i]):one(D[i]))*(j>=0&&j!==i?one(E[j]):1n);
   assert(6n*sup(t)<=sup(prefix)*signedNorm);
   for(let z=0;z<6;z++)(j<0?first:second)[z]+=t[z];
   termChecks++;
 }
 const f2=zero(),g2=zero();
 function recurse(i,position,mass,u,w,c){
   if(i===k){f2[position]+=mass*u;g2[position]+=mass*(u*w-c);enumerated++;return;}
   for(let j=0;j<6;j++)recurse(i+1,table[position][j],mass*P[i][j],u+M*sx[i][j]-mx[i],w+M*sy[i][j]-my[i],c+cxy[i]);
 }
 recurse(0,0,1n,0n,0n,0n);
 assert.deepEqual(first,f2);assert.deepEqual(second,g2);config++;
}
console.log(JSON.stringify({config,enumerated,termChecks}));
