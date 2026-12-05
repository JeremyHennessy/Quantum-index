// Run: node verify-wilson-source-weighted-local-bridge.mjs
let params=0, placements=0, reflectionChecks=0;
for(let rn=1;rn<24;rn++) for(let tn=1;tn<18;tn++) for(let en=1;en<14;en++){
 // r=rn/24; tau=tn/18; epsilon=en/14. Common denominator includes a's factor 2.
 const D=2*24*18*14;
 const tau=tn*(D/18), rho=2*rn*(18-tn)*14;
 const temporal=D-rho, spatial=2*rn*(18-tn)*(14-en), a=temporal+rn*(18-tn)*en;
 if(!(temporal>=tau && temporal<a && a+spatial<D && spatial>0))throw Error("budget");
 params++;
}
const axes=[0,1,2,3],add=(x,i)=>x.map((t,k)=>t+Number(i===k)),key=([x,i,j])=>x.join()+":"+i+","+j;
const pair=(x,i,j)=>[x,Math.min(i,j),Math.max(i,j)];
for(const t of axes)for(const i of axes)for(const j of axes)if(t!==i&&t!==j&&i<j){
 const cut=axes.find(k=>k!==t&&k!==i&&k!==j);
 for(const pi of [t,i,j])for(let c=2;c<=5;c++)for(let shift=0;shift<4;shift++){
   const x=axes.map(k=>k===cut?0:k===pi?c:shift);
   const f=[pair(x,t,i),pair(x,t,j),pair(add(x,j),t,i),pair(add(x,i),t,j),pair(add(x,t),i,j)];
   if(new Set(f.map(key)).size!==5)throw Error("duplicate face");
   if(f.some(([y,a,b])=>y[cut]!==0||[a,b].includes(cut)||y[pi]<=0))throw Error("not in retained positive cut");
   const flip=([y,a,b])=>[y.map((v,k)=>k===pi?-v-Number(a===pi||b===pi):v),a,b];
   const f2=f.map(flip), keys=new Set([...f,...f2].map(key));
   if(keys.size!==10)throw Error("reflection overlap");
   for(const mark of f){if(key(flip(flip(mark)))!==key(mark))throw Error("not involutive");reflectionChecks++;}
   placements++;
 }
}
console.log(JSON.stringify({params,placements,reflectionChecks}));
