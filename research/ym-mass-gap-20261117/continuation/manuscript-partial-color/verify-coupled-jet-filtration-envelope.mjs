// Exact Newton staircase and independent complete modular filtration at small q.
const P=65521; let checks=0;
function eq(x,y){if(x!==y)throw Error(x+' != '+y);checks++;}
function ck(x){eq(Boolean(x),true)}
const mod=x=>((x%P)+P)%P;
function pow(a,n){let y=1;while(n){if(n&1)y=mod(y*a);a=mod(a*a);n>>=1}return y}
for(let q=1;q<=300;q++){
 const hist=Array(2*q+2).fill(0);
 for(let i=0;i<=2*q+1;i++)for(let j=0;j<=q-Math.floor(i/2);j++)hist[i+j]++;
 for(let d=0;d<=q;d++)eq(hist[d],d+1);
 for(let j=1;j<=q+1;j++)eq(hist[q+j],q-j+2);
 let t=0;
 for(let d=2*q+1;d>=q+1;d--){t+=hist[d];const j=d-q;eq(t,(q-j+2)*(q-j+3)/2)}
 eq(hist.reduce((a,b)=>a+b,0),(q+1)*(q+2));
}
// Complete rank of ordinary evaluation monomials over one good prime.
for(let q=1;q<=14;q++){
 const a=341*q,c=160*q, map=[];
 for(let i=0;i<=q;i++)for(let j=0;i+j<=q;j++)map.push([i,j],[a-i,c-j]);
 const basis=new Map();let lower=0;
 for(let d=0;d<=2*q+1;d++){
  for(let i=0;i<=d;i++){
   const row=map.map(([x,y])=>mod(pow(x,i)*pow(y,d-i)));
   for(let k=0;k<row.length;k++)if(row[k]){
    if(!basis.has(k)){
     const s=pow(row[k],P-2);
     for(let l=k;l<row.length;l++)row[l]=mod(row[l]*s);
     basis.set(k,row);break;
    }
    const b=basis.get(k),s=row[k];
    for(let l=k;l<row.length;l++)row[l]=mod(row[l]-s*b[l]);
   }
  }
  lower+=d<=q?d+1:2*q-d+2;
  ck(basis.size>=lower);
  if(q<=8)eq(basis.size,lower); // finite observations, not a theorem
 }
 eq(basis.size,map.length);
}
console.log(checks+' exact staircase and modular rank checks passed');
