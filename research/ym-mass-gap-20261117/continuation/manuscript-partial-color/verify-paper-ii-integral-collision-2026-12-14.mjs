function verify(){
 const P=65521, mod=x=>(x%P+P)%P;
 const chk=(a,b)=>{if(!a)throw Error(b)};
 function pow(a,n){let b=1;while(n){if(n&1)b=mod(a*b);a=mod(a*a);n>>=1;}return b}
 const ch=(n,k)=>{let v=1;for(let j=1;j<=k;j++)v=mod(mod(v*(n-j+1))*pow(j,P-2));return v};
 const rank=(columns,n)=>{const m=Array.from({length:n},(_,i)=>columns.map(c=>c[i]??0));let r=0;for(let j=0;j<columns.length;j++){let i=r;while(i<n&&!m[i][j])i++;if(i===n)continue;[m[r],m[i]]=[m[i],m[r]];let inv=pow(m[r][j],P-2);for(let l=r+1;l<n;l++)if(m[l][j]){const v=mod(m[l][j]*inv);for(let k=j;k<columns.length;k++)m[l][k]=mod(m[l][k]-v*m[r][k]);}r++;}return r;};
 let modCases=0,monomials=0,sharp=0,rankCases=0,corners=0;
 for(let n=4;n<35;n++)for(let r1=1;r1<=4;r1++)for(let r2=1;r2<=4;r2++){
  const r=r1+r2;if(r>n)continue;
  for(const h of [1,2,3]){
   for(let j=0;j<=n;j++){
    let A=new Map([[`${j},${h*j}`,1]]),D=n;
    for(let i=0;i<r;i++){
     const B=new Map(),alpha=1+i,beta=i<r1?0:2+i,order=h+(i%2);
     for(const [str,c] of A){const [k,s]=str.split(",").map(Number);if(k){const t=`${k-1},${s}`;B.set(t,mod((B.get(t)||0)+mod(c*alpha)*k));}if(k<D&&beta){const t=`${k},${s+order}`;B.set(t,mod((B.get(t)||0)+mod(c*beta)*(D-k)));}}
     A=B;D--;
    }
    chk([...A].every(([key,c])=>!c||+key.split(",")[1]>=h*r),"weighted attenuation");
    if(j===r){chk(A.get(`0,${h*r}`)!==0,"leading valuation attained");sharp++;}
    monomials++;
   }
   modCases++;
  }
  if(r+2<=n+1){
   const cols=[];
   for(const [len,lambda] of [[r,0],[1,1],[1,7]]){
    const m=n-len+1;
    for(let j=0;j<len;j++){const c=Array(n+1).fill(0);for(let k=0;k<=m;k++)c[j+k]=mod(ch(m,k)*pow(mod(-lambda),k));cols.push(c);}
   }
   chk(rank(cols,n+1)===cols.length,"merged plus distinct residue jets");rankCases++;
  }
 }
 for(let q=1;q<=28;q++)for(let n=8*q;n<=8*q+7;n++)for(let d=0;d<=q;d++)for(let e=0;e<=q;e++){
  const s=q+1,A=s-d,B=s-e,p=n-q+d,pd=n-q+e,admit=n>=Math.max(7*q+6-2*d,6*q+Math.max(d,e)+4);
  for(const j of [d,q]){
   const t=n+j+e, free=2*j;
   chk(2*(s-1)<t-free&&2*pd>t,"forbidden equal-leaf corners");
   chk(Math.max(0,j-e)<=s+B,"frame pole covered");
   if(admit){const margin=n+1-A-2*s-B;
    chk(q+d<margin&&q+(q-e)<margin,"shifted exterior slots");
    chk(n<2*(n-q)-B&&n+3*q-d<2*pd-s,"specialized same-leaf margins");
   }
   chk(p>2*q+1,"two-chord link separation");corners++;
  }
 }
 return {modCases,monomials,sharp,rankCases,corners};
}
console.log(verify());
