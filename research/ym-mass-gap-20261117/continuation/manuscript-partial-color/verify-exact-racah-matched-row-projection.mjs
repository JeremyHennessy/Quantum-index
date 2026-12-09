const ck=(x,m)=>{if(!x)throw Error(m);};
const F=[1000003,1000033].map(p=>{
 const mod=x=>((x%p)+p)%p;
 function inv(x){let e=p-2,v=1;while(e){if(e&1)v=mod(v*x);x=mod(x*x);e>>=1;}return v;}
 const fac=[1];for(let j=1;j<=400;j++)fac[j]=mod(fac[j-1]*j);
 const ifac=fac.map(inv);
 function six(a,b,c,d,e,f){
   const X=[a+b+c,a+e+f,d+b+f,d+e+c].map(x=>x/2),Y=[a+b+d+e,a+c+d+f,b+c+e+f].map(x=>x/2);
   let v=0;
   for(let z=Math.max(...X);z<=Math.min(...Y);z++){
    let w=fac[z+1];for(const x of X)w=mod(w*ifac[z-x]);for(const y of Y)w=mod(w*ifac[y-z]);
    v=mod(v+(z&1?-w:w));
   }
   return v;
 }
 function rank(a){
   let h=0;
   for(let j=0;j<(a[0]?.length??0);j++){
     let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
     [a[h],a[i]]=[a[i],a[h]];
     const v=inv(a[h][j]);for(let c=j;c<a[h].length;c++)a[h][c]=mod(a[h][c]*v);
     for(let k=h+1;k<a.length;k++)if(a[k][j]){
       const y=a[k][j];for(let c=j;c<a[k].length;c++)a[k][c]=mod(a[k][c]-y*a[h][c]);
     }
     h++;
   }
   return h;
 }return {six,rank};
});
const rng=(()=>{let s=289415;return N=>((s=(Math.imul(s,1664525)+1013904223)>>>0)>>>8)%N;})();
const tri=(a,b,c)=>Math.abs(a-b)<=c&&c<=a+b&&(a+b+c)%2===0;
let blocks=0,ranks=0,compound=0;
for(const n of [7,8,11,14,16,22,23,29,30,31,32,34,40,50]){
 let K=Math.floor(9*n/29);
 for(let A=n-K-(n-K)%2;A<=n+K;A+=2)for(let B=n-K-(n-K)%2;B<=n+K;B+=2){
  const J=Array.from({length:2*n+1},(_,i)=>i).filter(i=>tri(A,B,i)&&tri(n,n,i));
  const S=Array.from({length:4*n+1},(_,i)=>i).filter(i=>tri(A,n,i)&&tri(B,n,i));
  ck(S.length===J.length,"two invariant bases");if(!J.length)continue;
  const t=S.filter(i=>i<=K).length,lo=J.filter(i=>i<=K);
  for(let rep=0;rep<4;rep++){
   const retained=rep===0?lo:rep===1?J.filter(i=>i>K):J.filter(i=>rng(5)<(rep===2?2:4));
   for(const sign of [0,1]){
    const chosen=retained.filter(j=>(n-j/2)%2===sign), k=Math.min(t,chosen.length);
    const actual=Math.max(...F.map(f=>f.rank(chosen.map(j=>S.slice(0,t).map(s=>f.six(B,A,j,n,n,s))))));
    ck(actual===k,"actual projection rank "+JSON.stringify([n,A,B,rep,sign,t,actual,k]));
    ranks++;
   }
  }
  blocks++;
 }
}
function tuples(n,u,start=0,pref=[]){return u===0?[pref]:Array.from({length:n-start},(_,i)=>start+i).flatMap(i=>i+u<=n?tuples(n,u-1,i+1,[...pref,i]):[]);}
for(let n=1;n<=11;n++)for(let t=1;t<=n;t++)for(const row of tuples(n,t)){
 let H=row.slice();for(let i=0;i<t;i++)while(H[i]>i){ck(i===0||H[i]-1>H[i-1],"vacant ordered adjacent hop");H[i]--;compound++;}
 ck(H.every((j,i)=>j===i),"connected wedge graph");
}
ck([1,0,-1].every((_,i,a)=>(a[i-1]??0)+(a[i+1]??0)===0)&&[1,0,-1][1]===0,"interior-window control");
console.log({blocks,ranks,compound,primes:2});
