// Exact finite quaternion-group arithmetic for conditional and exterior finite tilt.
// This is not a sampler of the ambient SU(2) Wilson law.
function check(v,why){if(!v)throw Error(why);}
const unit=(s,a)=>4*s+a;
function mul(x,y){
  const a=x%4,b=y%4;let s=(x>>2)^(y>>2);
  if(a===0)return unit(s,b);
  if(b===0)return unit(s,a);
  if(a===b)return unit(s^1,0);
  if(b!==a%3+1)s^=1;
  return unit(s,6-a-b);
}
const inv=x=>x%4?x^4:x;
const dot=(x,y)=>x%4===y%4?((x>>2)===(y>>2)?1:-1):0;
let rows=0,tuples=0,comparisons=0,changed=0,tiltVariance=0;
for(let k=0;k<9;k++)for(const t of [-1,0,1])for(const u of [-1,0,1]){
  let sum=0n,aq=0n,ar=0n,ac=0n,anchored=0n, alternateSum=0n, alternateSource=0n;
  let direct=0n,directAQ=0n,directAC=0n;
  for(const h of [0,1,2]){
    const profile=[0,1,2,3].map((i)=>Array.from({length:8},(_,x)=>{
      const p=2+dot(x,(i+k+h)%8)+dot(x,(i+2*k+2*h+1)%8);
      const s=dot(x,(i+3*h+3)%8), r=dot(x,(i+k+2)%8);
      return (2n**BigInt(p))*(3n**BigInt(2+t*s+u*r));
    }));
    const outside=3n**BigInt(2+t*(h-1)+u*(h===1?1:-1));
    const outsideBase=3n**2n;
    const A=BigInt(2*h-1), c=BigInt((k%2)?h-1:2);
    const left=Array(8).fill(0n),right=Array(8).fill(0n);
    const pairL=(x,y)=>mul(mul((h+k)%8,inv(x)),y);
    const pairR=(x,y)=>mul(mul(x,inv(y)),(2*h+k)%8);
    for(let x=0;x<8;x++)for(let y=0;y<8;y++){
      left[pairL(x,y)]+=profile[0][x]*profile[1][y];
      right[pairR(x,y)]+=profile[2][x]*profile[3][y];rows+=2;
    }
    const z=left.reduce((x,y)=>x+y)*right.reduce((x,y)=>x+y);
    const res=8n*left.reduce((x,y,i)=>x+y*right[i],0n)-z;
    sum+=outside*z;aq+=A*outside*(c*z+res);ac+=A*outside*c*z;ar+=A*outside*res;
    anchored+=A*outside*z;
    alternateSum+=outsideBase*z;alternateSource+=A*outsideBase*z;
    for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let d=0;d<8;d++)for(let e=0;e<8;e++){
      const w=outside*profile[0][a]*profile[1][b]*profile[2][d]*profile[3][e];
      const Q=c+(pairL(a,b)===pairR(d,e)?7n:-1n);
      direct+=w;directAQ+=w*A*Q;directAC+=w*A*c;tuples++;
    }
  }
  check(direct===sum && directAQ===aq && directAC===ac && aq-ac===ar,"exact exterior reweight");
  if(k%2===0)check(ac===2n*anchored,"constant Haar reference retains exact native response");
  if(anchored*alternateSum!==alternateSource*sum)changed++;
  if(ar!==0n)tiltVariance++;
  comparisons++;
}
check(changed>0 && tiltVariance>0,"nontrivial controls");console.log(JSON.stringify({rows,tuples,comparisons,changed,tiltVariance}));
