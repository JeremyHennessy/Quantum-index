const P=65521;
const ck=(x,msg)=>{if(!x)throw Error(msg)};
for(let d=2;d*d<=P;d++)ck(P%d!==0,'prime pivot field');
const mod=x=>(x%P+P)%P, mpow=(a,n)=>{let b=1;for(;n;n>>=1,a=mod(a*a))if(n&1)b=mod(b*a);return b};
const C=Array.from({length:40},(_,n)=>Array(n+1).fill(1));for(let n=1;n<40;n++)for(let j=1;j<n;j++)C[n][j]=C[n-1][j-1]+C[n-1][j];
const bin=(n,j)=>j<0||n<j?0:C[n][j], K=(a,b,t)=>4096*a+64*b+t;
function add(m,k,c,reduce=x=>x){const v=reduce((m.get(k)||0)+c);ck(Number.isSafeInteger(v),'exact addition');if(v)m.set(k,v);else m.delete(k);}
function mul(m,n){const a=new Map();for(const[i,x]of m)for(const[j,y]of n){ck(Number.isSafeInteger(x*y),'exact multiplication');add(a,i+j,x*y);}return a;}
const A=new Map([[K(1,0,0),1],[K(1,1,0),1],[K(0,1,0),1]]);
const B=new Map([[K(1,0,0),1],[K(1,1,0),1],[K(0,0,0),-1]]);
function powers(a,m){const b=[new Map([[0,1]])];for(let i=1;i<=m;i++)b.push(mul(b[i-1],a));return b}
function raw(q,d,a,c,T,J,shifts,metadata=[]){
 const ap=powers(A,a+c+d),bp=powers(B,a+c+d),groups=[];
 for(const k of shifts){
   const group=[];groups.push(group);
   for(let x=0;x<=a-k;x++)for(let y=0;y<=c+k;y++)if(x+y>=a+c-q) {
     const v=new Map(); for(let i=0;i<=x;i++)for(let j=0;j<=y;j++)if(i+j>q){
        const coeff=bin(x,i)*bin(y,j)*((-1)**(j+k));
        for(const [ix,u]of mul(ap[d-k+j],bp[k+i]))add(v,ix+K(0,i,i+j),u*coeff);
     }
     let gap=0;const L=q+d; const o=new Map([[x+y,2**x]]);
     for(let i=0;i<=q;i++)for(let j=0;i+j<=q;j++)for(let p=0;p<=i;p++)for(let t=0;t<=j;t++)add(o,p+t,-bin(x,i)*bin(y,j)*bin(i,p)*bin(j,t)*2**p*((-1)**(i+j-p-t)));
     for(let i=0;i<=k;i++)for(let j=0;j<=d-k;j++)for(const[z,u]of o){
       const r=i+j+z;if(r<=L)gap+=u*bin(k,i)*bin(d-k,j)*2**i*((-1)**(i+j))*4**r*7**(L-r);
     }
     ck(Number.isSafeInteger(gap),'exact gap coefficient');
     if(gap)v.set(999999,gap);
     for(let u=0;u<=T;u++)for(let v0=0;v0<=J;v0++){metadata.push([k,x,y,u,v0].join(','));group.push(new Map([...v].map(([ix,w])=>[ix===999999?ix:ix+K(u,v0,0),w])));}
   }
 }
 return groups;
}
function modularNull(cols) {
 const piv=new Map(),free=[],relation=[];
 for(let j=0;j<cols.length;j++){
  const v=new Map([...cols[j]].filter(([l])=>l!==999999).map(([r,y])=>[r,mod(y)]).filter(([,y])=>y));
  const rep=new Map([[j,1]]);
  while(v.size){let l=Infinity;for(const i of v.keys())if(i<l)l=i;
   const c=v.get(l),old=piv.get(l);
   if(old) {
    for(const [i,y]of old.v)add(v,i,-c*y,mod);
    for(const [i,y]of old.rep)add(rep,i,-c*y,mod);
   }else {
    const ci=mpow(c,P-2);
    for(const [i,y]of v)v.set(i,mod(y*ci));
    for(const [i,y]of rep)rep.set(i,mod(y*ci));
    piv.set(l,{v,rep});break;
   }
  }
  if(!v.size){free.push(j);relation.push(rep);}
 }
 return {rank:piv.size,free,relation};
}
function reconstruct(x) {
 const bound=Math.floor(Math.sqrt((P-1)/2));let a=P,b=x,c=0,d=1;
 while(Math.abs(b)>bound){const q=Math.floor(a/b);[a,b,c,d]=[b,a-q*b,d,c-q*d];}
 if(d<0){b=-b;d=-d;}
 ck(d>0&&d<=bound&&mod(x*d-b)===0,'rational reconstruction at '+x);
 return [BigInt(b),BigInt(d)];
}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
function certify(q,d,a,c,T,J) {
 const cols=raw(q,d,a,c,T,J,[0,d]).flat(),{rank,free,relation}=modularNull(cols);
 const expected=cols.length-rank;
 ck(expected===free.length,'rank-nullity');let items=0,checks=0,maxv=0n,maxL=0n;
 for(const [k,v]of relation.entries()){
  const rec=[...v].map(([j,u])=>[j,...reconstruct(u)]);
  let D=1n;for(const [,f,g]of rec)D=D/gcd(D,g)*g;
  if(D>maxL)maxL=D;
  const out=new Map();
  for(const [j,f,g]of rec){
   const u=f*(D/g);
   if(u>maxv)maxv=u;if(-u>maxv)maxv=-u;
   ck(free.indexOf(j)<0||(j===free[k]&&u===D),'independent free coordinate');
   for(const[i,w]of cols[j]){
    ck(Number.isSafeInteger(w),'exact input');
    out.set(i,(out.get(i)||0n)+u*BigInt(w));items++;
   }
  }
  ck(rec.some(([j,f,g])=>j===free[k]&&f===g),'free coordinate is nonzero');
  for(const [i,x]of out){ck(x===0n,'exact rational null vector or gap row failed at '+i+': '+x);checks++;}
 }
 return {q,d,a,c,T,J,columns:cols.length,rank,nullity:relation.length,rows_checked:checks,source_terms:items,max_integer_null_coefficient:String(maxv),max_common_denominator:String(maxL)};
}
function threeShift() {
 const groups=[],cols=raw(2,4,7,3,2,8,[0,2,4],groups).flat();
 const lookup=new Map(groups.map((u,i)=>[u,i])),out=new Map(),shifts=new Set();
 const D2=powers(B,2),F2=powers(A,2);
 let sourceTerms=0;
 for(let i=0;i<=6;i++){
   const k=i<=2?4:i===3?2:0, r=i-4+k,s=6-i-k;
   const coeff=mul(F2[r],D2[s]);
   for(const [j,w]of coeff){
     const p=Math.floor(j/4096), t=(j%4096)/64+k+s, col=lookup.get([k,i+1,7-i,p,t].join(','));
     ck(Number.isInteger(col),'three-shift term lies in exact bounded source domain');
     shifts.add(k);
     for(const [i,y]of cols[col])out.set(i,(out.get(i)||0n)-BigInt(w*bin(6,r+4-k)*((-1)**k))*BigInt(y));
     sourceTerms++;
   }
 }
 ck(shifts.size===3,'three positions are used');
 for(const[i,w]of out)ck(i===999999?w===131072n:w===0n,'literal three-shift witness at row '+i);
 ck(out.get(999999)===131072n,'detect nonzero primitive quotient gap');
 return {shifts:[...shifts].sort(),exact_zero_rows:out.size-1,sourceTerms,integer_gap:String(out.get(999999))};
}
console.log(JSON.stringify(certify(2,4,7,3,2,8)));
console.log(JSON.stringify(threeShift()));

