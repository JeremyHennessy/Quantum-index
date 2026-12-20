import assert from 'node:assert/strict';
// Exhaustive square-tile nearest-neighbor / matching-lattice crossing duality.
let checks=0, patterns=0;
function crossing(w,h,mask,open){
 const index=(x,y)=>w*y+x, q=[], seen=new Set(), val=(x,y)=>!!(mask>>index(x,y)&1);
 const start=open?Array.from({length:h},(_,y)=>[0,y]):Array.from({length:w},(_,x)=>[x,0]);
 for(const [x,y] of start)if(val(x,y)===open){q.push([x,y]);seen.add(index(x,y));}
 for(let i=0;i<q.length;i++){
    const [x,y]=q[i];if(open?x===w-1:y===h-1)return true;
    for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
      if((dx===0&&dy===0)||(open && dx!==0&&dy!==0))continue;
      const a=x+dx,b=y+dy,id=index(a,b);
      if(a<0||a>=w||b<0||b>=h||seen.has(id)||val(a,b)!==open)continue;
      seen.add(id);q.push([a,b]);
    }
 }
 return false;
}
for(let w=1;w<=4;w++)for(let h=1;h<=4;h++)for(let m=0;m<2**(w*h);m++){
 assert.equal(crossing(w,h,m,true),!crossing(w,h,m,false));checks++;patterns++;
}
// Exact independent binomial-side arithmetic for the rare-closure envelope.
// C and D are unnormalized upper bounds of good closure and disseminated bad.
for(let k=0;k<=24;k++)for(let c=1n;c<=5n;c++)for(let d=1n;d<=5n;d++){
 let a=0n,choose=1n;
 for(let b=0;b<=k;b++){a+=choose*c**BigInt(k-b)*d**BigInt(b);
 if(b<k)choose=choose*BigInt(k-b)/BigInt(b+1);}
 assert.equal(a,(c+d)**BigInt(k));checks++;
}
console.log(checks+' exact checks including '+patterns+' crossing patterns');
