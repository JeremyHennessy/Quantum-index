import assert from 'node:assert/strict';
const ok=(b,m)=>assert.ok(b,m);
function cfg(n,K,J){const q=K>>1,k=K-((K-n)%2+2)%2,U=(n+k)/2,R=n-U-1,d=n+q-J,m=n-q;
 return {q,k,U,R,d,m}; }
const c3=x=>x*(x-1)*(x-2)/6;
function inc(n,K){const q=K>>1,{R}=cfg(n,K,q+1),C=Math.min(q+1,R-q),L=n-2*q-1;
 ok(C>=0&&C<=L&&C<=q+1);return 2*(C*L*(q+1)-c3(C+1));}
function match(n,q){let count=0;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
 const low=Math.abs(i-j),hi=Math.min(i+j,n,i<=q||j<=q?n:q);count+=Math.max(0,hi-low+1);
 }return count;}
let direct=0,bounds=0,blocks=0,controls=0,hardChecks=0,dualActual=0,minorCases=0;
const data=[];
for(let n=29;n<=220;n++)for(let K=0;K<=Math.max(Math.floor(9*n/29),Math.floor((n-4)/3));K++){
 const q=K>>1;let sum=0;const {k,R}=cfg(n,K,q+1),C=Math.min(q+1,R-q);
 for(let J=q+1;J<n-q;J++)for(let b=0;b<=q;b++){
  const h=J-q+b;sum+=Math.min(C,h);blocks++;
  if(b===q&&J===q+1)ok(h>=1);
 }
 ok(2*sum===inc(n,K),'finite sum');
 const ambient=((n+1)**3+n+1)/2,old3=3*(n-2*q-1)*(q+1)**2+(q+1)**3-c3(q+2);
 const total=match(n,q)+6*c3(k+3)+old3+inc(n,K);ok(total<=ambient,'physical rank cannot exceed ambient');bounds++;
 if([[29,9],[32,8],[52,13],[80,24],[100,25],[150,48]].some(([a,b])=>n===a&&K===b))
   data.push([n,K,inc(n,K),total,ambient-total]);
}
const upper=a=>1-4*a*a+9*a*a*a/8;
ok(upper(.25)===393/512&&Math.abs(upper(1/3)-43/72)<1e-14);
for(const P of [1009,1021]){
 const mod=x=>((x%P)+P)%P;
 const C=Array.from({length:180},()=>Array(180).fill(0));C[0][0]=1;
 for(let n=1;n<180;n++)for(let k=0;k<=n;k++)C[n][k]=mod((C[n-1][k]||0)+(C[n-1][k-1]||0));
 const bin=(n,k)=>k<0||k>n?0:C[n][k];
 const inv=x=>{let b=P-2,a=x,z=1;while(b){if(b&1)z=z*a%P;a=a*a%P;b>>=1}return z;};
 function rank(cols,rows){
  let mat=Array.from({length:rows},(_,i)=>cols.map(c=>c[i]||0));let j=0;
  for(let c=0;c<cols.length&&j<rows;c++){let k=j;while(k<rows&&!mat[k][c])k++;if(k===rows)continue;
   [mat[k],mat[j]]=[mat[j],mat[k]];let a=inv(mat[j][c]);for(let k=c;k<cols.length;k++)mat[j][k]=mod(mat[j][k]*a);
   for(let r=j+1;r<rows;r++){if(!mat[r][c])continue;let b=mat[r][c];for(let k=c;k<cols.length;k++)mat[r][k]=mod(mat[r][k]-b*mat[j][k]);}j++;
  }
  return j;
 }
 for(let h=1;h<49;h++)for(let r=1;r<=Math.min(h,16);r++){
  const cols=Array.from({length:r},(_,c)=>Array.from({length:r},(_,i)=>bin(h,r+i-c)));
  ok(rank(cols,r)===r,'bottom-column determinant');minorCases++;
 }
 for(const [n,K] of [[12,2],[17,3],[29,9],[32,8],[33,8],[41,6],[46,10],[52,13],[63,15],[79,20],[80,24],[91,29],[100,32]]){
  const q=K>>1;let R=cfg(n,K,q+1).R;
  for(const J of new Set([q+1,q+2,Math.ceil(n/2),n-q-1])){
   const {d,m}=cfg(n,K,J),size=(R+1)*(q+1),pos=(i,j)=>i*(q+1)+j;
   const A=[],B=[];
   function column(a,b,h){
    const arr=Array(size).fill(0);
    for(let i=a;i<=R;i++)for(let j=b;j<=q;j++){
     const s=i-a,t=j-b; if(s+t<=h)arr[pos(i,j)]=mod((s%2?-1:1)*bin(h,s)*bin(h-s,t));
    }
    return arr;
   }
   for(let a=0;a<=q;a++)for(let b=0;b<=q;b++){A.push(column(a,b,d-a-b));B.push(column(a,b,m));}
   const newR=(q+1)**2+Array.from({length:q+1},(_,b)=>Math.min(q+1,R-q,J-q+b)).reduce((a,b)=>a+b,0);
   ok(rank(A,size)===(q+1)**2,'full 13 rank');ok(rank([...A,...B],size)===newR,'two actual multidegree chart images');direct++;
   const dimension=Array.from({length:R+1},(_,r)=>Array.from({length:q+1},(_,s)=>Math.abs(r-s)<=J&&J<=2*n-r-s).filter(Boolean).length).reduce((a,b)=>a+b,0);
   ok(newR<=dimension,'triangle row capacity');
   const old=(q+1)**2+Array.from({length:q+1},(_,b)=>Math.max(0,Math.min(q+1,R-d+b))).reduce((a,b)=>a+b,0);
   ok(newR>=old,'old detector embeds');if(J===q+1){ok(newR>old,'positive low-total gain');controls++;}
   if(n>33)continue;
   // Independent reconstruction by polarization, not the monomial formula of the theorem.
   const make=()=>new Map(), one=new Map([[0,1]]);
   const put=(map,key,v)=>{const w=mod((map.get(key)||0)+v);if(w)map.set(key,w);else map.delete(key);};
   const add=(a,b,f=1)=>{const z=new Map(a);for(const [k,v] of b)put(z,k,v*f);return z;};
   const mul=(a,b)=>{const z=make();for(const [i,u] of a)for(const [j,w] of b){
    const r=Math.floor(i/(q+1))+Math.floor(j/(q+1)),s=i%(q+1)+j%(q+1);
    if(r<=R&&s<=q)put(z,pos(r,s),u*w);
   }return z;};
   const xp=new Map([[pos(1,0),1]]),yp=q?new Map([[pos(0,1),1]]):new Map();
   const t=[xp,make(),add(one,yp),one], pw=t.map(v=>{const out=[one];for(let i=1;i<=2*n;i++)out.push(mul(out[i-1],v));return out;});
   function pow(poly,i){let out=one;for(let p=0;p<i;p++)out=mul(out,poly);return out;}
   const cached=new Map();
   function polar(a,b,s0,s1,l){const k=[a,b,s0,s1,l].join(',');if(cached.has(k))return cached.get(k);
    const z=make(),den=inv(bin(s0+s1,l));
    for(let i=Math.max(0,l-s1);i<=Math.min(s0,l);i++){const c=mod(mod(bin(s0,i)*bin(s1,l-i))*den);
      for(const [key,v] of mul(pw[a][i],pw[b][l-i]))put(z,key,v*c);
    }cached.set(k,z);return z;
   }
   const dense=m=>Array.from({length:size},(_,i)=>m.get(i)||0);
   function cg(a,b,c,d,n0,n1,n2,n3,r,s){
    const p=(n0+n1-r)/2,u=(n2+n3-s)/2,k=(r+s-2*J)/2;
    const d1=pow(add(t[b],t[a],-1),p),d2=pow(add(t[d],t[c],-1),u);
    let v=make();for(let l=0;l<=k;l++){v=add(v,mul(polar(a,b,n0-p,n1-p,l),polar(c,d,n2-u,n3-u,k-l)),(l%2?-1:1)*bin(k,l));}
    return dense(mul(mul(d1,d2),v));
   }
   const eligible=(r,s)=>Math.abs(r-s)<=2*J&&2*J<=r+s;
   const hrows=[];
   for(let r=0;r<=R;r++)for(let s=0;s<=q;s++){
     const i=2*(n-r),j=2*(n-s);if(eligible(i,j))hrows.push(cg(0,1,2,3,n,n,n,n,i,j));
   }
   ok(hrows.length===dimension&&rank(hrows,size)===dimension,'hard CG basis admits faithfully');hardChecks++;
   const full=[];
   for(const [n0,n1,n2,n3,e] of [[q,n,q,n,0],[n,q,n,q,1]])
   for(let r=0;r<=n0+n2;r+=2)for(let s=0;s<=n1+n3;s+=2){
    if(!eligible(r,s))continue;let z=cg(0,2,1,3,n0,n2,n1,n3,r,s);
    if(e===0){let zm=make();for(let l=0;l<z.length;l++)if(z[l])zm.set(l,z[l]);z=dense(mul(pow(add(t[2],t[0],-1),m),zm));}
    full.push(z); // [13]^m = 1 in this chart
   }
   ok(full.length===2*(q+1)**2&&rank(full,size)===newR,'independent actual opposite CG arms');dualActual++;
  }
 }
}
console.log(JSON.stringify({direct,bounds,blocks,controls,hardChecks,dualActual,minorCases,examples:data,quarter:[393,512],third:[43,72]}));
