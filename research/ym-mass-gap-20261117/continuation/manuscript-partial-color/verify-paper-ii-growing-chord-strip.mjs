// Exact corroboration of two independent coefficient descriptions.
const p=65521, mod=x=>((x%p)+p)%p, assert=(v,s)=>{if(!v)throw Error(s)};
const inv=x=>{assert(mod(x)!==0,"nonzero inverse");let r=1;for(let a=mod(x),k=p-2;k;k>>=1,a=mod(a*a))if(k&1)r=mod(r*a);return r;};
const fac=[1];for(let i=1;i<=1024;i++)fac.push(mod(i*fac[i-1]));
const fi=fac.map(inv);
const f=(n,i)=>i<0||n<i?0:mod(fac[n]*fi[n-i]);
const c=(n,i)=>i<0||n<i?0:mod(f(n,i)*fi[i]);
const sg=i=>i%2?-1:1;
function rank(q){const a=q.map(x=>x.map(mod));let r=0;for(let j=0;j<(a[0]?.length??0);j++){const i=a.findIndex((row,k)=>k>=r&&row[j]);if(i<0)continue;[a[i],a[r]]=[a[r],a[i]];const u=inv(a[r][j]);for(let k=r+1;k<a.length;k++){const z=mod(a[k][j]*u);for(let b=j;b<a[k].length;b++)a[k][b]=mod(a[k][b]-z*a[r][b]);}r++;}return r;}
const counts={topProjectionBlocks:0,topProjectionEntries:0,orthogonalityEntries:0,lowHighestBlocks:0,lowHighestColumns:0,finiteRankLedgers:0};
const beta=(a,b)=>mod(mod(fac[a]*fac[b])*fi[a+b+1]);
// Expand coefficients of (y-w)^m(u-w)^i(y-u)^(g-i) and apply the literal transvectant.
function topRow(q,g,r,e,i){
 const m=2*q+1-g,B=3*q+2,P=B-r+g,Qr=m+q+g-r,ell=m+g-e;
 assert(ell<=P&&ell<=Qr,"admitted derivatives");
 let z=0;
 for(let t=0;t<=m&&t<=e;t++){
   const j=e-t;
   if(j>i)continue;
   for(let k=0;k<=g-i;k++){
     const u=i-j+k;
     const coef=mod(sg(e+k)*mod(c(m,t)*mod(c(i,j)*c(g-i,k))));
     z=mod(z+sg(u)*mod(coef*mod(fac[P-u]*fac[Qr-ell+u])));
   }
 }
 return mod(z*fi[P+Qr-ell+1]);
}
// Independent beta and integration-by-parts computation using expanded p_e(z).
function moment(q,g,r,e,i){
 const m=2*q+1-g,B=3*q+2,A=B-r,d=q-r;
 let z=0;
 for(let j=0;j<=e;j++)for(let l=0;l<=j&&l<=e+d;l++){
   const coef=mod(sg(e+j-l+i)*mod(c(m,e-j)*mod(fi[j]*mod(c(j,l)*mod(f(d+e,l)*f(A+j,j-l))))));
   z=mod(z+coef*beta(e-l+d+i,A+l));
 }
 return z;
}
// Direct derivative polarization in Y=e0, with no bY restrictions on the low blocks.
function lowRow(q,g,k,r,i,v,u){
 const B=3*q+2,h=B+q+g-2*r,t=k-r,j=t-u;
 if(j<0||j>t||k-u-v<0)return 0;
 let z=0;
 for(let w=0;w<=i&&w<=v;w++){
   const b=j-(v-w);if(b<0)continue;
   const scalar=mod(sg(r-i+w)*mod(c(i,w)*mod(c(j,v-w)*mod(f(g-w,v-w)*f(B-r+w,b)))));
   z=mod(z+scalar);
 }
 return mod(mod(sg(j)*c(t,j))*mod(inv(f(h,j))*z));
}
for(const [q,g] of [[4,1],[7,2],[10,3],[11,3],[13,4],[17,5],[22,7]]){
 assert(q>=3*g+1,"exact analytic range");
 for(let r=2*g+1;r<=q+g;r++){
   const L=Math.max(0,r-q),A=[];
   for(let e=L;e<=g;e++){
     const row=[];
     for(let i=L;i<=g;i++){
       const x=topRow(q,g,r,e,i),y=moment(q,g,r,e,i);
       assert(x===y,"literal transvection agrees with integrated moment");
       row.push(x);counts.topProjectionEntries++;counts.orthogonalityEntries++;
     }
     A.push(row);
   }
   assert(rank(A)===g-L+1,"forbidden high-deficit block injective");counts.topProjectionBlocks++;
 }
 for(let k=0;k<=2*q+g;k++){
   const pars=[];
   for(let r=0;r<=2*g;r++)if(k>=r&&k-r<=2*q-g)
     for(let i=Math.max(0,r-q);i<=Math.min(g,r);i++)pars.push([r,i]);
   const A=[];
   for(let v=0;v<=g;v++)for(let u=0;u<q-g-v;u++)
     A.push(pars.map(([r,i])=>lowRow(q,g,k,r,i,v,u)));
   assert(rank(A)===pars.length,"all low blocks killed by literal polarized initial jets");
   counts.lowHighestBlocks++;counts.lowHighestColumns+=pars.length;
 }
 const n=6*q+4-g,R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2;
 const J=(q+1)**2+q*(q+1)*(2*q+1)/3,D=((q+1)**3+q+1)/2;
 assert(n>=5*q+4&&n>3*q&&n+1>=4*(q+1)&&4*q+1-n<0,"original descent guards");
 assert(10*R-17*J+2*D<=((n+1)**3+n+1)/2,"ambient rank");
 counts.finiteRankLedgers++;
}
console.log(JSON.stringify(counts));
