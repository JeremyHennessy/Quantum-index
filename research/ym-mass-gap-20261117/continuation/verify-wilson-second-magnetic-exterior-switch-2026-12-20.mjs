import assert from 'node:assert/strict';
// Exact doubled closed-loop hard-core gas on a chain of touching plaquettes.
// Each occupied cell touches its two neighboring vertices. Variables f and g
// are local functions of both possible incident loop labels.
let checks=0, witness=0;
for(let n=2;n<=9;n++){
 const states=Array.from({length:1<<n},(_,i)=>i).filter(i=>!(i&(i<<1)));
 for(let offset=0;offset<3;offset++){
 const weights=states.map(mask=>Array.from({length:n},(_,i)=>mask>>i&1).reduce((p,bit,i)=>p*(bit?BigInt(2+(offset+i)%4):1n),1n));
 const Z=weights.reduce((sum,b)=>sum+b,0n);
 for(let f=0;f<=n;f++)for(let g=f+1;g<=n;g++){
   const obs=(i,j)=>2*(j>0?(i>>(j-1))&1:0)-(j<n?(i>>j)&1:0);
   let F=0n,G=0n,FG=0n,S=0n,Sc=0n,P=0n;
   states.forEach((a,i)=>{
     const fa=obs(a,f),ga=obs(a,g),w=weights[i];
     F+=w*BigInt(fa);G+=w*BigInt(ga);FG+=w*BigInt(fa*ga);
     states.forEach((b,j)=>{
       const u=a|b,ww=w*weights[j],c=BigInt((fa-obs(b,f))*(ga-obs(b,g)));
       const connected=Array.from({length:g-f},(_,k)=>!!(u>>(f+k)&1)).every(Boolean);
       S+=ww*c;
       if(connected){Sc+=ww*c;P+=ww;return;}
       witness++;
       let left=f,right=f;
       while(left>0&&(u>>(left-1)&1))left--;
       while(right<n&&(u>>right&1))right++;
       const region=((1<<right)-1)^((1<<left)-1);
       const aa=(a&~region)|(b&region),bb=(b&~region)|(a&region);
       const ia=states.indexOf(aa),ib=states.indexOf(bb);
       assert(ia>=0&&ib>=0);checks++;
       assert.equal(aa|bb,u);checks++;
       assert.equal(weights[ia]*weights[ib],ww);checks++;
       assert.equal(obs(aa,f),obs(b,f));assert.equal(obs(bb,f),fa);checks+=2;
       assert.equal(obs(aa,g),ga);assert.equal(obs(bb,g),obs(b,g));checks+=2;
     });
   });
   assert.equal(S,2n*(FG*Z-F*G));checks++;
   assert.equal(Sc,S);checks++;
   assert((S<0n?-S:S)<=16n*P);checks++;
 }
 }
}
console.log(checks+' exact checks, including '+witness+' disconnected swaps');
