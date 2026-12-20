import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++};
function bridge(n,K){
 let x=[[1n,0n],[0n,1n]];
 for(let h=0;h<n;h++)x=x.map(r=>[r[0]*K[0][0]+r[1]*K[1][0],r[0]*K[0][1]+r[1]*K[1][1]]);
 return x;
}
const bits=(n,i)=>n>>i&1,L=5;
const common=Array.from({length:L-1},(_,i)=>[i,i+1]);
const A=s=>Number(bits(s,1)!==bits(s,2)), B=s=>bits(s,3), AB=s=>A(s)*B(s);
let nonzero=false,disconnected=0,connected=0;
function make(cap){
 const a=[];
 for(let x=0;x<2**L;x++)for(let flags=0;flags<2**common.length;flags++){
   let w=cap[bits(x,L-1)][bits(x,0)];
   for(const [k,[i,j]] of common.entries())w*=bits(flags,k)?(bits(x,i)===bits(x,j)?3n:1n):2n;
   a.push({x,flags,w});
 }
 return a;
}
for(const K of [[[3n,1n],[1n,2n]],[[4n,1n],[2n,3n]],[[2n,1n],[3n,5n]]])for(const [n,m] of [[1,2],[2,4],[1,6],[3,7]]){
 const U=make(bridge(n,K)),V=make(bridge(m,K)),c1=bridge(n,K),c2=bridge(m,K);
 const Z1=U.reduce((s,u)=>s+u.w,0n),Z2=V.reduce((s,v)=>s+v.w,0n);
 for(const [mark,roots] of [[A,[1,2]],[B,[3]],[AB,[1,2,3]]]){
  let bad=0n,goodWeight=0n,res=0n,full=0n;
  for(const u of U)for(const v of V){
   const live=u.flags|v.flags,mask=new Set(roots),stack=roots.slice();
   while(stack.length){const e=stack.pop();for(const [k,[i,j]] of common.entries())
     if(bits(live,k)&&(i===e||j===e)){const f=i===e?j:i;if(!mask.has(f)){stack.push(f);mask.add(f);}}}
   const flip=[...mask].reduce((s,x)=>s|(1<<x),0),w=u.w*v.w,d=BigInt(mark(u.x)-mark(v.x));
   full+=w*d;
   if(mask.has(0)||mask.has(L-1)){bad+=w*d;res+=w;connected++;continue;}
   disconnected++;
   let flagFlip=0;for(const [k,[i,j]] of common.entries())if(mask.has(i)&&mask.has(j))flagFlip|=1<<k;
   const pp=(u.x&~flip)|(v.x&flip),qq=(v.x&~flip)|(u.x&flip);
   const f1=(u.flags&~flagFlip)|(v.flags&flagFlip),f2=(v.flags&~flagFlip)|(u.flags&flagFlip);
   const p=U[(pp<<common.length)+f1],q=V[(qq<<common.length)+f2];
   ok(p.w*q.w===w);ok(mark(p.x)===mark(v.x)&&mark(q.x)===mark(u.x));
   ok(c1[bits(p.x,L-1)][bits(p.x,0)]===c1[bits(u.x,L-1)][bits(u.x,0)]);
   ok(c2[bits(q.x,L-1)][bits(q.x,0)]===c2[bits(v.x,L-1)][bits(v.x,0)]);
   goodWeight+=w*d;
  }
  const et=U.reduce((s,u)=>s+u.w*BigInt(mark(u.x)),0n)*Z2-V.reduce((s,v)=>s+v.w*BigInt(mark(v.x)),0n)*Z1;
  ok(full===et&&bad===et&&goodWeight===0n);ok(res<=Z1*Z2&&bad<=res&&bad>=-res);
  nonzero||=et!==0n;
 }
}
ok(nonzero&&disconnected>0&&connected>0);
for(let m=2;m<22;m++)for(let N=8*m;N<20*m;N++)for(let d=0;d<=Math.floor(N/2);d++){
 const D=Math.max(m,d),b=Math.floor((N-D-m)/(2*m));
 if(b<2)continue;
 ok(N-D-2*b*m>=m&&N-D-2*b*m<3*m);
 const lag=Math.max(0,Math.floor(d/(2*m-1))-1);
 ok(b+lag>=N/(2*m)-4);
}
console.log(JSON.stringify({checks,disconnected,connected,nonzero}));
