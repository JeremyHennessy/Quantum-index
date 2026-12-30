
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a||1n};
class R{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero");if(d<0n){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(r){return new R(this.n*r.d+r.n*this.d,this.d*r.d)}mul(r){return new R(this.n*r.n,this.d*r.d)} eq(r){return this.n===r.n&&this.d===r.d}}
const zero=new R(0),one=new R(1);let checks=0;
const ck=b=>{if(!b)throw Error("failure "+checks);checks++};
const lambda=m=>m*(m+2);
function c(m,k,gap){let result=zero;for(let l=0;l<=k;l++){let ell=lambda(m-2*l),den=1n;for(let j=0;j<=k;j++)if(j!==l)den*=BigInt(lambda(m-2*j)-ell);result=result.add(new R(1n,den*(2n**BigInt(ell*gap))))}return result}
const fall=(n,k)=>{let r=1n;for(let j=0;j<k;j++)r*=BigInt(n-j);return r};
const dbl=n=>{let r=1n;for(let j=n;j>0;j-=2)r*=BigInt(j);return r};
function haar(v){let deg=v.reduce((s,x)=>s+x,0);if(v.some(x=>x%2))return zero;let num=v.reduce((s,x)=>s*dbl(x-1),1n),den=1n;for(let j=0;j<deg/2;j++)den*=BigInt(4+2*j);return new R(num,den)}
function add(P,key,coef){P.set(key,(P.get(key)||zero).add(coef))}
function lap(P){let out=new Map;for(let [key,v] of P){let ex=key.split(",").map(Number);for(let j=0;j<4;j++)if(ex[j]>=2){let y=[...ex];y[j]-=2;add(out,y.join(","),v.mul(new R(ex[j]*(ex[j]-1))))}}return out}
function heat(P,gap){let out=new Map;for(let [key,val] of P){let q=new Map([[key,val]]),m=key.split(",").map(Number).reduce((a,b)=>a+b,0);for(let k=0;k<=Math.floor(m/2);k++){let C=c(m,k,gap);ck(C.n>=0n);for(let [p,v] of q)add(out,p,C.mul(v));q=lap(q)}}return out}
function mult(P,v){let out=new Map;for(let [key,val] of P){let ex=key.split(",").map(Number);for(let j=0;j<4;j++){let b=[...ex];b[j]++;add(out,b.join(","),val.mul(new R(v[j])))}}return out}
const dot=(a,b)=>a.reduce((x,v,i)=>x+v*b[i],0);
function lapPair(terms,vec){let out=[];for(let {indices,co} of terms)for(let i=0;i<indices.length;i++)for(let j=i+1;j<indices.length;j++){let v=2*dot(vec[indices[i]],vec[indices[j]]);if(v)out.push({indices:indices.filter((_,k)=>k!==i&&k!==j),co:co.mul(new R(v))})}return out}
function haarPair(indices,vec){if(indices.length%2)return zero;if(!indices.length)return one;let sum=zero;const i=indices[0];for(let k=1;k<indices.length;k++)sum=sum.add(new R(dot(vec[i],vec[indices[k]])).mul(haarPair(indices.filter((_,j)=>j!==0&&j!==k),vec)));return sum.mul(new R(1,4+indices.length-2))}
function heatPair(terms,vec,gap){let out=[];for(let term of terms){let m=term.indices.length,q=[term];for(let k=0;k<=Math.floor(m/2);k++){let C=c(m,k,gap);for(let x of q)out.push({indices:x.indices,co:C.mul(x.co)});q=lapPair(q,vec)}}return out}
for(let seed=1;seed<=15;seed++)for(let n=2;n<=7;n++){
 let vec=Array.from({length:n},(_,i)=>Array.from({length:4},(_,j)=>(seed*7+i*5+j*3+seed*i*j)%5-2));let gaps=Array.from({length:n-1},(_,i)=>1+(seed+i)%2);
 let P=new Map([["0,0,0,0",one]]),terms=[{indices:[],co:one}];
 for(let i=n-1;i>=0;i--){P=mult(P,vec[i]);terms=terms.map(t=>({indices:[...t.indices,i],co:t.co}));if(i>0){P=heat(P,gaps[i-1]);terms=heatPair(terms,vec,gaps[i-1])}}
 let a=zero,b=zero;for(let [key,v] of P)a=a.add(v.mul(haar(key.split(",").map(Number))));for(let t of terms)b=b.add(t.co.mul(haarPair(t.indices,vec)));ck(a.eq(b));
}
console.log("PASS exact spherical polynomial/Gram moments",checks,"assertions; 90 signed-vector/time cases")
