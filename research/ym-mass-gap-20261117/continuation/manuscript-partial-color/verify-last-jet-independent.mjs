import {readFileSync} from 'node:fs';
function unz(s){
 const abc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
 let bits=0,x=0;const bytes=[];
 for(const c of s){const v=abc.indexOf(c);if(v<0)continue;x=(x<<6)|v;bits+=6;if(bits>=8){bits-=8;bytes.push((x>>bits)&255);}}
 let pos=16,out=[];
 function read(n){let z=0;for(let j=0;j<n;j++,pos++)z|=((bytes[pos>>3]>>(pos&7))&1)<<j;return z}
 function tree(lens){
  let count=Array(16).fill(0),next=Array(16).fill(0),a=0;
  lens.forEach(x=>{if(x)count[x]++});for(let i=1;i<16;i++){a=(a+count[i-1])<<1;next[i]=a}
  const M=new Map();lens.forEach((k,i)=>{if(k)M.set((1<<k)|next[k]++,i)});
  return ()=>{let p=1;for(let i=1;i<16;i++){p=(p<<1)|read(1);if(M.has(p))return M.get(p);}throw Error("Huffman");}
 }
 const order=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
 const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
 let last;
 do{
  last=read(1);const t=read(2);
  if(t===0){pos=(pos+7)&~7;const l=read(16);if((l^read(16))!==65535)throw Error("stored length");for(let i=0;i<l;i++)out.push(read(8));continue;}
  let l,d;
  if(t===1){l=tree(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8));d=tree(Array(32).fill(5));}
  else if(t===2){
   const k=read(5)+257,m=read(5)+1,q=read(4)+4,e=Array(19).fill(0);
   for(let i=0;i<q;i++)e[order[i]]=read(3);
   const get=tree(e),a=[];
   while(a.length<k+m){const z=get();if(z<16)a.push(z);else{
    const prev=z===16?a.at(-1):0,L=z===16?3+read(2):z===17?3+read(3):11+read(7);
    for(let i=0;i<L;i++)a.push(prev);
   }}
   if(a.length!==k+m)throw Error("invalid lengths");l=tree(a.slice(0,k));d=tree(a.slice(k));
  }else throw Error("invalid block");
  while(true){const z=l();if(z<256){out.push(z);continue}if(z===256)break;
   const k=z-257,L=lb[k]+read(k<8||k===28?0:(k>>2)-1),x=d();let D;
   if(x<4)D=x+1;else{const j=(x>>1)-1;D=1+((2+(x&1))<<j)+read(j);}
   if(out.length<D||out.length+L>1000000)throw Error("invalid backref");for(let i=0;i<L;i++)out.push(out[out.length-D]);
  }
 }while(!last);
 let a=1,b=0;out.forEach(x=>{a=(a+x)%65521;b=(b+a)%65521});
 const end=bytes.slice(-4).reduce((s,x)=>s*256+x,0);
 if(end!==b*65536+a)throw Error("checksum");
 return JSON.parse(out.map(x=>String.fromCharCode(x)).join(""));
}

const requires=(q,s)=>{if(!q)throw Error(s)};
const choose=(a,k)=>{
 if(k===0)return [[]];
 if(k>a.length)return [];
 return a.flatMap((v,i)=>choose(a.slice(i+1),k-1).map(w=>[v,...w]));
};
const E=choose([0,1,2,3,4,5],2);
const at=(i,j)=>E.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const roots=new Set(choose([0,1,2,3,4,5],4).flatMap(q=>Array.from({length:8},(_,j)=>q.concat([j>>2,(j>>1)%2,j%2]).join(","))));
// Recover affine coefficients by evaluating the literal scalar graph formula at the origin and each unit basis vector.
function scalar(xs,Q,sel){
 const n=xs[15],k=xs[16],d=xs[17],m=n-d,h=d-k,T=n-k;
 const [A,B,C,D]=Q;
 const eq=[[at(A,C),at(B,D)],[at(A,D),at(B,C)],[at(A,B),at(C,D)]];
 const [p,q,w]=eq.map((e,j)=>xs[e[sel[j]]]);
 const r=p+q-2*h+1;
 const vals=xs.concat([n-8*k,8*k+7-n,n-4,m-1,p-h,q-h,w-h,p-xs[eq[0][1-sel[0]]],q-xs[eq[1][1-sel[1]]],r,m-r]);
 for(let v=0;v<6;v++){
  const residual=E.reduce((s,e,i)=>s+(e.includes(v)?xs[i]:0),0);
  const rem=residual-(Q.includes(v)?d:n);
  vals.push(rem,-rem);
 }
 const G=xs.slice(0,15);
 for(const e of eq[2])G[e]+=r;
 for(const e of eq[1])G[e]+=m-r;
 const supply=Array(6).fill(0),take=Array(6).fill(0);
 for(let ix=0;ix<15;ix++){const [a,b]=E[ix];supply[a]+=G[ix];take[b]+=G[ix];}
 // Use incoming multiplicities (equal to n - outgoing modulo residual degree equations).
 // Certificate row conventions use n - outgoing; check equivalence independently on legal graphs.
 const demand=supply.map(v=>n-v);
 let balance=0;const mid=demand.map((d,i)=>{const t=balance-d;balance+=supply[i]-d;return t;});
 const cuts=E.map(([a,b])=>[supply[a],demand[b],...mid.slice(a+1,b)].map(x=>T-1-x));
 return [...vals,...cuts.flat()];
}
function build(Q,sel){
 const X=Array(18).fill(0),origin=scalar(X,Q,sel);
 const diff=Array.from({length:18},(_,i)=>{X[i]=1;const val=scalar(X,Q,sel);X[i]=0;return val.map((v,j)=>v-origin[j]);});
 const fs=origin.map((v,j)=>[...diff.map(a=>BigInt(a[j])),BigInt(v)]);
 const fixed=fs.splice(0,41);
 const branches=E.map(([a,b])=>fs.splice(0,b-a+1));
 requires(!fs.length&&fixed.length===41,"row width");
 return [fixed,branches];
}
function verify(cs){
 const open=new Set(roots);let leaves=0,branches=0,maxDepth=0;
 for(const {quartet,choices,proof} of cs){
  requires(open.delete([...quartet,...choices].join(",")),"root coverage or duplication");
  const [fixed,tests]=build(quartet,choices);
  function visit(t,rows,used){
   maxDepth=Math.max(maxDepth,used.size);
   if(t.f){
    requires(Object.keys(t).length===1&&t.f.length,"leaf shape");
    const sums=Array(19).fill(0n);
    for(const [i,m] of t.f){
     requires(Number.isSafeInteger(i)&&i>=0&&i<rows.length&&Number.isSafeInteger(m)&&m>0,"invalid witness entry");
     rows[i].forEach((x,k)=>{sums[k]+=BigInt(m)*x});
    }
    requires(sums.slice(0,18).every(x=>x===0n)&&sums[18]<0n,"non-contradictory leaf");
    leaves++;return;
   }
   const j=t.pair;
   requires(Object.keys(t).length===2&&tests[j]&&!used.has(j)&&t.children.length===tests[j].length,"incomplete or illegal split");
   branches++;t.children.forEach((child,i)=>visit(child,[...rows,tests[j][i]],new Set([...used,j])));
  }
  visit(proof,fixed,new Set());
 }
 requires(!open.size,"missing root");
 return {roots:cs.length,leaves,branches,maxDepth};
}
function run(b64){
 const cs=unz(b64),result=verify(cs);const reject=f=>{try{f()}catch{return 1}throw Error("damaged proof accepted")};
 let rejects=reject(()=>verify(cs.slice(1)));
 const d=JSON.parse(JSON.stringify(cs));d[0].proof.children.pop();rejects+=reject(()=>verify(d));
 const e=JSON.parse(JSON.stringify(cs));let node=e[0].proof;while(!node.f)node=node.children[0];node.f[0][1]=0;
 rejects+=reject(()=>verify(e));
 return {...result,signOrCoverageRejections:rejects};
}
console.log(run(readFileSync(new URL('./certificates.b64',import.meta.url),'utf8')));
