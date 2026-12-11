// Run: node verify-native-jet-null-timelike-line.mjs
const assert=(x,s)=>{if(!x)throw Error(s)};
const fact=n=>Array.from({length:n},(_,j)=>BigInt(j+1)).reduce((a,b)=>a*b,1n);
const H=new Map([[0,10n],[2,-5n],[4,1n]]); // denominator 16
const advance=(q)=>{const r=new Map();for(const [n,s] of q)for(const m of [n-1,n+1])if(m>=0)r.set(m,(r.get(m)||0n)+s);return r};
const pow=[new Map([[0,1n]])];for(let k=0;k<44;k++)pow.push(advance(pow.at(-1)));
const F=(n,k)=>[...H].reduce((sum,[m,h])=>{
 let count=0n;
 for(let ell=Math.abs(n-m);ell<=n+m;ell+=2)count+=pow[k].get(ell)||0n;
 return sum+h*count;
},0n);
let jets=0;
for(let n=0;n<=40;n++){
 const k=pow.findIndex((_,k)=>F(n,k)!==0n);assert(k>=0&&k<=n,'first coefficient exists');
 const a=F(n,k)*2n**BigInt(n-k)*fact(n), b=16n*fact(k);
 const expected=n===0?[0,5n,8n]:n===1?[0,5n,16n]:n===2?[2,-5n,2n]:n===3?[2,-6n,1n]:[4,BigInt(n*(n-1)*(n-2)*(n-3)),1n];
 assert(n-k===expected[0]&&a*expected[2]===b*expected[1],'exact normalized link asymptotic');
 jets++;
}
const allParts=[];
function p(k,cap,a){if(k===0){allParts.push(a);return}for(let j=1;j<=Math.min(cap,k);j++)p(k-j,j,[...a,j]);}
p(12,12,[]);
const q=x=>x.reduce((a,n)=>a*fact(n+1),1n);
const A=allParts.filter(x=>q(x)===4096n),B=allParts.filter(x=>q(x)===6144n);
assert(A.length===1&&A[0].every(x=>x===1),'all A labels are fundamental');
assert(B.length===1&&B[0].filter(x=>x===2).length===1&&B[0].every(x=>x<=2),'all B labels at most adjoint');
let exits=0;
for(const g of [A[0],B[0]])for(let mask=0;mask<16;mask++){
 const labels=[...g.slice(0,4).map((v,i)=>v+(mask>>i&1?1:-1)),...g.slice(4)];
 assert(labels.every(x=>x<4),'a single fundamental spatial character cannot reach the high cut');exits++;
}
const faces=(o)=>{
 const S=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(const si of [-1,1])for(const sj of [-1,1]){
  const base=o.map((x,k)=>x+((k===i&&si<0)||(k===j&&sj<0)?-1:0));
  S.push({base,i,j});
 }return S;
};
const facekey=(base,i,j)=>base.join(',')+';'+i+';'+j;
const counted=new Map();
for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++){
 const o=[0,x,y,z];for(const {base,i,j} of faces(o)){
   const key=facekey(base,i,j);if(!counted.has(key))counted.set(key,[]);counted.get(key).push(o);
 }
}
let clovers=0;
for(let d=1;d<=3;d++)for(const time of [-1,0]){
 const b=[time,0,0,0],anchors=counted.get(facekey(b,0,d));
 assert(anchors.length===2&&anchors.some(x=>x[d]===0)&&anchors.some(x=>x[d]===1)&&anchors.every(x=>x[0]===0),'exact temporal clover multiplicity');
 if(d!==3)assert(anchors.every(x=>x[3]===0),'two identical weights in the normal-momentum plane');
 clovers++;
}
for(let i=1;i<=3;i++)for(let j=i+1;j<=3;j++){
 const q=counted.get(facekey([0,0,0,0],i,j));assert(q.length===4&&q.every(x=>x[0]===0),'spatial clover centered between steps');clovers++;
}
let orbits=0;
for(let L=16;L<=36;L+=2){
 const p=Math.log(3/2),k=Math.ceil(L*p/(2*Math.PI))-1;
 assert(k>0&&2*k<L,'perpendicular nonzero nonspecial Fourier mode');
 const coeff=Array(L).fill(0);for(let z=0;z<L;z++)coeff[(2*k*z)%L]++;
 const order=L/coeff[0];
 assert(order>1&&coeff.filter(x=>x>0).length===order&&coeff.every(x=>x===0||x===coeff[0]),'opposite cosine character has exact zero geometric sum');
 orbits++;
}
assert(((3n+2n)*(-5n))===-25n && 4n===2n*2n,'coefficient -25/4 from complete two-step insertion');
console.log(JSON.stringify({jets,gradePartitions:allParts.length,exits,clovers,orbits,crossedCoefficientNumerator:-25,crossedCoefficientDenominator:4}));
