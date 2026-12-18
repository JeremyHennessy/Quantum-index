
let checks=0;function ok(b){if(!b)throw Error('check '+checks);checks++;}
function C(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a;}
for(let n=3;n<=81;n+=2){
 const N=BigInt(n),m=(n-1)/2,z=5n**N;
 let norm=0n,m1=0n,m2=0n;
 for(let j=0;j<=n;j++){
 const a=C(n,j)*(4n**BigInt(j)+4n**BigInt(n-j)),s=BigInt(2*j-n);
 norm+=a;m1+=a*(s<0n?-s:s);m2+=a*s*s;}
 ok(norm===2n*z);ok(5n*m1>=3n*N*norm);
 ok(25n*m2===norm*N*(25n+9n*(N-1n)));
 ok(C(2*m,m)*4n**BigInt(m)<=4n**BigInt(2*m));
}
const P=1009, mod=x=>(x%P+P)%P;
function compositions(d,m){return m===1?[[d]]:Array.from({length:d+1},(_,j)=>compositions(d-j,m-1).map(x=>[j,...x])).flat();}
function actual(m,k,d){
 const B=compositions(d,m),idx=new Map(B.map((v,i)=>[v.join(),i])), R=[];
 if(d<k)return B.length;
 const coeff=compositions(k,m).map(alpha=>({alpha,w:alpha.reduce((a,x,i)=>a+i*x,0),c:Number(alpha.reduce((a,x,i)=>a*C(k-alpha.slice(0,i).reduce((z,w)=>z+w,0),x),1n))}));
 const bases=[];
 for(const q of compositions(d-k,m)){
  const forms=Array.from({length:1+(m-1)*k},()=>new Int32Array(B.length));
  for(const {alpha,w,c} of coeff)forms[w][idx.get(alpha.map((v,i)=>v+q[i]).join())]+=c;
  for(const row of forms){
   for(let j=0;j<row.length;j++){
    const v=mod(row[j]);if(!v)continue;
    if(!R[j]){
     let inv=1;while(mod(v*inv)!==1)inv++;
     for(let c=j;c<row.length;c++)row[c]=mod(row[c]*inv);
     R[j]=row;break;
    }else for(let c=j;c<row.length;c++)row[c]=mod(row[c]-v*R[j][c]);
   }
  }
 }
 return B.length-R.filter(Boolean).length;
}
for(const [m,k] of [[3,2],[3,3],[5,2],[5,3],[7,1],[7,2]]){
 const d=((m+1)/2)*(k-1);
 ok(actual(m,k,d)>0);ok(actual(m,k,d+1)===0);
}
const hilb=Array.from({length:11},(_,d)=>Array.from({length:Math.min(d,7)+1},(_,j)=>Number(C(7,j))*(-1)**j*(d-j+1)**6).reduce((s,v)=>s+v,0));
ok(hilb.join()===[1,57,302,302,57,1,0,0,0,0,0].join());
console.log('PASS '+checks+' exact phase moment, modular power-rank and Segre Hilbert checks');