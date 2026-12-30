const p=10007,mod=x=>((x%p)+p)%p;function pow(x,k){let z=1;while(k){if(k&1)z=mod(z*x);x=mod(x*x);k>>=1}return z}function bin(n,k){let z=1;for(let j=1;j<=k;j++)z=mod(z*(n-j+1)*pow(j,p-2));return z}
function cnt(lo,hi,parity){lo+=((parity-lo)%2+2)%2;return hi<lo?0:Math.floor((hi-lo)/2)+1}
function dims(q,h,t,J){let n=8*q+h,r=q+1,E=n-3*r,s=2*q+1,c=2*(s-t)+2*r,cp=c+2*r,a=n-2*r,b=E-r,Q=a+b-2*r;return{n,r,E,c,b,I:cnt(Math.max(Math.abs(n-c),Math.abs(b-J)),Math.min(n+c,b+J),h%2),A:cnt(Math.max(n+c-2*Math.min(n,c,a),Math.abs(b-J)),Math.min(n+c,b+J),h%2),B:cnt(Math.max(Math.abs(a-b),Math.abs(cp-J)),Math.min(Q,cp+J),0)}}
function add(map,key,v){let z=mod((map.get(key)||0)+v);if(z)map.set(key,z);else map.delete(key)}
const enc=a=>a.join(","),dec=s=>s.split(",").map(Number);
function highest(n,c,k){let m=new Map;for(let j=0;j<=k;j++)add(m,enc([j,k-j]),(-1)**j*bin(k,j));return m}
function lower(m,d0,d1){let a=new Map;for(let [key,val]of m){let [i,j]=dec(key);if(i<d0)add(a,enc([i+1,j]),val*(d0-i));if(j<d1)add(a,enc([i,j+1]),val*(d1-j))}return a}
function invariant(n,c,b,J,P){let k=(n+c-P)/2,l=(b+J-P)/2,hu=[highest(n,c,k)],ha=[highest(b,J,l)];for(let j=1;j<=P;j++){hu.push(lower(hu[j-1],n,c));ha.push(lower(ha[j-1],b,J))}
let pol=new Map;for(let j=0;j<=P;j++)for(let [k1,v1]of hu[j])for(let [k2,v2]of ha[P-j])add(pol,k1+","+k2,(-1)**j*v1*v2);return pol}
function direction(pol,n){let m=new Map;for(let [key,v]of pol){let [i,j,k,l]=dec(key);if(i<n)add(m,key,v*(n-i));if(i)add(m,enc([i-1,j+1,k,l]),v*i)}return m}
function contraction(pol,n,b){let m=new Map;for(let [key,v]of pol){let [i,j,k,l]=dec(key);if(i<n&&k)add(m,enc([i,j,k-1,l]),v*(n-i)*k);if(i&&k<b)add(m,enc([i-1,j,k,l]),-v*i*(b-k))}return m}
function rank(cols){let bases=new Map,r=0;for(let col of cols){let x=new Map(col);while(x.size){let k=[...x.keys()].sort()[0],v=x.get(k);let base=bases.get(k);if(!base){let z=pow(v,p-2);for(let [a,b]of x)x.set(a,mod(b*z));bases.set(k,x);r++;break}for(let [a,b]of base)add(x,a,-v*b)}}return r}
let direct=0,columns=0;for(let q of [2,3])for(let h of [0,6,7])for(let t of [0,q,2*q+1]){let {E}=dims(q,h,t,0);for(let J of [...new Set([0,2,2*Math.floor(E/2),2*E])]){if(J>2*E)continue;let {n,r,c,b,I,A,B}=dims(q,h,t,J),cols=[];for(let P=Math.max(Math.abs(n-c),Math.abs(b-J));P<=Math.min(n+c,b+J);P+=2){if((P-n-c)%2!==0)continue;let m=invariant(n,c,b,J,P);for(let s=0;s<2*r;s++)m=direction(m,n-s);for(let s=0;s<r;s++)m=contraction(m,n-2*r-s,b-s);cols.push(m)}let got=rank(cols);if(cols.length!==I||got!==Math.min(A,B)){console.log("FAIL",q,h,t,J,"I/A/B",I,A,B,"cols",cols.length,"rank",got);throw Error("direct");}direct++;columns+=I}}
console.log("Direct invariant-polynomial maps",direct,"columns",columns,"PASS");
