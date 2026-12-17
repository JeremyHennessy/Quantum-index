import assert from 'node:assert/strict';
let checks=0;
function verify(b){assert.ok(b);checks++;}

function bin(n,k){if(n<k||k<0)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;}
function wt(ds,target){let r=0n;for(let m=0;m<1<<ds.length;m++){
 let a=target,sign=1;for(let i=0;i<ds.length;i++)if(m>>i&1){sign=-sign;a-=ds[i]+1;}
 r+=BigInt(sign)*bin(a+ds.length-1,ds.length-1);
}return r;}
function dim(ds){const a=ds.reduce((s,v)=>s+v,0)/2;return wt(ds,a)-wt(ds,a-1);}

for(let n=8;n<=260;n++){
 const q=Math.floor(n/8),r=BigInt(n%8), t=BigInt(q-1),Q=BigInt(q);
 const d0=dim([n,n,n,n,n,n]), d1=dim([q,q,n,n,n,n]),d2=dim([q,q,q,q,n,n]);
 const w=BigInt(n-2*q-1);
 const box=(2n*w**3n+w)/3n;
 verify(d0===(BigInt(n+1)**3n+BigInt(n+1))/2n);
 verify(d1===BigInt(n+1)*(Q+1n)**2n-Q*(Q+1n)*(Q+2n)/2n);
 verify(d2===(2n*(Q+1n)**3n+(Q+1n))/3n);
 const L=d0-10n*d1+12n*d2-box;
 verify(6n*L===270n*t**3n+(1032n+84n*r)*t*t+(894n+336n*r)*t+156n+190n*r+21n*r*r-r**3n);
 verify(L>=26n);
 if(n<=32){let a=0;for(let i=q+1;i<n-q;i++)for(let j=q+1;j<n-q;j++)for(let k=q+1;k<n-q;k++){const l=2*n-i-j-k;if(l>=q+1&&l<n-q)a++;}
 verify(BigInt(a)===box);}
}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;}
function choose(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v;}
const box=[];
for(let a=2;a<=6;a++)for(let b=2;b<=6;b++)for(let c=2;c<=6;c++)for(let d=2;d<=6;d++)if(a+b+c+d===16)box.push([a,b,c,d].join(','));
const pos=new Map(box.map((t,i)=>[t,i]));const rows=[];
for(let v of [1,2])for(let i=0;i<=1;i++)for(let j=0;j<=1;j++)for(let k=2;k<=6;k++)for(let l=2;l<=6;l++)if(i+j+k+l===9){
 const arr=new Array(85).fill(0n),w=v===1?2:1;
 for(let h=0;h<=7;h++){
  const arrt=[];arrt[0]=i+h;arrt[v]=j+7-h;arrt[w]=k;arrt[3]=l;
  if(pos.has(arrt.join(',')))arr[pos.get(arrt.join(','))]+=(h%2===1?-1n:1n)*choose(7,h);
 }
 rows.push(arr);
}
function rank(m){
 const rows=m.map(x=>x.slice());let l=0;
 for(let j=0;j<85;j++){
  const s=rows.findIndex((r,i)=>i>=l&&r[j]!==0n);if(s<0)continue;
  [rows[s],rows[l]]=[rows[l],rows[s]];
  for(let i=l+1;i<rows.length;i++){
   const k=rows[i][j];if(!k)continue;
   rows[i]=rows[i].map((v,c)=>rows[l][j]*v-k*rows[l][c]);
   const g=rows[i].reduce(gcd,0n);if(g>1n)rows[i]=rows[i].map(v=>v/g);
  }l++;
 }
 return l;
}

verify(box.length===85);
verify(rows.length===36);
verify(rank(rows)===36);
verify(rank(rows.slice(0,rows.length/2))===18);
verify(369-10*33+12*6-(85-36)===62);
console.log(checks+' exact checks; 36 independent chord columns and >=62 lost invariant classes at onset');