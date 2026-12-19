// Exact affine/gluing fixture. Edges are a surrogate for dual faces.
let checks=0; const ok=x=>{if(!x)throw Error('check '+checks);checks++};
const e=[[0,1],[1,2],[2,0],[2,3],[3,4],[4,5],[5,3],[5,6],[6,7],[7,8],[8,6]];
const n=e.length, full=(1<<n)-1, p=0, K=[0,7,1904,1911], H=(1<<4)|(1<<8);
const bit=(d,a)=>(d>>a)&1, pop=x=>{let r=0;for(;x;x&=x-1)r++;return r};
const adj=e.map(([a,b])=>e.reduce((r,[c,d],i)=>r|((a===c||a===d||b===c||b===d)?1<<i:0),0));
function grow(d,p){let s=1<<p;for(;;){let t=s;for(let i=0;i<n;i++)if(bit(s,i))t|=d&adj[i];if(t===s)return s;s=t}}
function boundary(d){return e.reduce((r,[a,b],i)=>bit(d,i)?r^(1<<a)^(1<<b):r,0)}
function ball(r){let s=1<<p;for(let j=0;j<r;j++){let t=s;for(let i=0;i<n;i++)if(bit(s,i))t|=adj[i];s=t}return s}
function weight(d,cfg){let w=1n;for(let i=0;i<n;i++)w*=bit(d,i)?BigInt(cfg[i]):17n;return w}
ok(K.every(d=>boundary(d)===0&&pop(d&H)%2===0));
let changedExt=0,switches=0,boundaryEvents=0;
for(let s=1;s<=93;s++)for(let R=1;R<=5;R++){
 const b=ball(R),inner=ball(R-1);
 for(let eta=0;eta<=full;eta+=13){
  const et2=eta^((s*137+eta*59)&(full^b));
  const a=Array.from({length:n},(_,i)=>1+((s+3*i+eta)%13));
  const c=a.map((v,i)=>bit(b,i)?v:1+(v*s+3*i)%15);
  const D=K.map(x=>eta^x),E=K.map(x=>et2^x);
  changedExt+= +(eta!==et2);
  let fullSum=0n,remainder=0n,pay=0n;
  for(const d of D)for(const f of E){
   const h=bit(d,p)-bit(f,p);if(!h)continue;
   const C=grow(d^f,p),w=weight(d,a)*weight(f,c);
   fullSum+=BigInt(h)*w;
   if((C&~inner)!==0||pop(C&H)%2){
    remainder+=BigInt(h)*w;pay+=w;boundaryEvents++;continue;
   }
   ok(boundary(C)===0);ok(D.includes(d^C)&&E.includes(f^C));
   ok(w===weight(d^C,a)*weight(f^C,c));switches++;
  }
  ok(fullSum===remainder);ok(-pay<=fullSum&&fullSum<=pay)
 }
}
ok(changedExt>0&&switches>0&&boundaryEvents>0);
console.log(JSON.stringify({checks,changedExt,switches,boundaryEvents}));
