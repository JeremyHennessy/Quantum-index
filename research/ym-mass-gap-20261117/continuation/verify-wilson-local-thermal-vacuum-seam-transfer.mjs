import assert from 'node:assert/strict';
let checked=0;const test=x=>{checked++;assert.ok(x);}; const abs=x=>x<0n?-x:x;
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const mult=perms.map(a=>perms.map(b=>perms.findIndex(p=>p.join()===b.map(i=>a[i]).join())));
const k=[7n,3n,3n,1n,1n,3n];const id=0, inv=mult.map(r=>r.indexOf(id));
const powers=[[1n,0n,0n,0n,0n,0n]];
for(let m=1;m<=6;m++){const x=Array(6).fill(0n);for(let a=0;a<6;a++)for(let b=0;b<6;b++)x[mult[a][b]]+=powers[m-1][a]*k[b];powers.push(x);}
for(let m=2;m<=6;m++)for(let loc=0;loc<m;loc++){
 const x=Array.from({length:6},()=>Array(6).fill(0n));
 const walk=(at,g,w,marked)=>{if(at===m){x[g][marked]+=w;return;}for(let a=0;a<6;a++)walk(at+1,mult[g][a],w*k[a],at===loc?a:marked);};
 walk(0,id,1n,0);
 for(let g=0;g<6;g++)for(let h=0;h<6;h++)test(x[g][h]===k[h]*powers[m-1][mult[inv[h]][g]]);
}
function distribution(L,pad,periodic,selected,coupling){
 const N=L+2*pad;const X=Array(1<<selected.length).fill(0n);
 for(let w=0;w<(1<<N);w++){
   const bit=i=>(w>>i)&1;
   let weight=1n;for(let i=0;i<N;i++)if(bit(i))weight*=2n;
   for(let i=0;i<N-1;i++)weight*=bit(i)===bit(i+1)?10n+coupling:10n-coupling;
   // Exact sum over an independent closure bit h: seam factors (10+h)(10+J h s_last s_first).
   if(periodic)weight*=bit(0)===bit(N-1)?200n+2n*coupling:200n-2n*coupling;
   let j=0;for(let i=0;i<selected.length;i++)j|=bit(selected[i]+pad)<<i;
   X[j]+=weight;
 }
 return X;
}
const sum=A=>A.reduce((a,b)=>a+b,0n);
function cov(A,F,G){const Z=sum(A),U=sum(A.map((w,i)=>w*F(i))),V=sum(A.map((w,i)=>w*G(i))),P=sum(A.map((w,i)=>w*F(i)*G(i)));return [P*Z-U*V,Z*Z];}
function maxmean(A,B,F){const a=sum(A),b=sum(B),x=sum(A.map((w,i)=>w*F(i)**4n)),y=sum(B.map((w,i)=>w*F(i)**4n));return x*b>=y*a?[x,a]:[y,b];}
for(let L=5;L<=12;L++)for(let pad=1;pad<=2;pad++)for(const coupling of [1n,2n]){
 for(let x=1;x<L-2;x++)for(const y of [x+1, Math.min(L-2,x+2)]){
   const S=[x,y],r=Math.min(x,L-1-y),A=distribution(L,0,true,S,coupling),B=distribution(L,pad,false,S,coupling),a=sum(A),b=sum(B);
   const tvn=sum(A.map((z,i)=>abs(z*b-B[i]*a))),tvd=2n*a*b;
   test(tvn*(2n**BigInt(r))<=4n*tvd);
   for(const F of [i=>(i&1)?3n:-1n,i=>(i&1)?0n:8n])for(const G of [i=>(i&2)?2n:-3n,i=>(i&2)?-9n:0n]){
    const [c,d]=cov(A,F,G),[e,f]=cov(B,F,G),[u,v]=maxmean(A,B,F),[z,k]=maxmean(A,B,G);
    test(abs(c*f-e*d)**4n*v*k*tvd**2n<=6n**4n*u*z*tvn**2n*(d*f)**4n);
   }
 }
}
console.log(JSON.stringify({checked}));
