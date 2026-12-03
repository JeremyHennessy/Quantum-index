import assert from 'node:assert/strict';
let checks=0;
const ck=x=>{assert.ok(x);checks++;};
const project=(a,b,c,u)=>{
 const d=Math.hypot(a-c,2*b), top=(a+c+d)/2, bot=(a+c-d)/2;
 const q=Math.hypot(b,top-a),v=b/q,w=(top-a)/q;
 return {top, Pi:bot/top>=Math.exp(-u)?[1,0,1]:[v*v,v*w,w*w]};
};
for(let k=1;k<=60;k++)for(const u of [0,.13,.65,2]){
 const a=.7+k/100,c=.55+k/90,b=.1+((k*11)%23)/100;
 const A=.2+(k%11)/3,B=.15+(k%19)/4,d=.05+(k%8)/10;
 const s=Math.exp(d*A/2),t=Math.exp(d*B/2),
   {top,Pi:[x,y,z]}=project(a,b,c,u), low=project(s*s*a,s*t*b,t*t*c,u).top;
 const transformed=project(s*s*x,s*t*y,t*t*z,u).top;
 ck(transformed<=Math.exp(u)*low/top+1e-12);
 const mark=(A>=B)?x:z, threshold=Math.max(A,B);
 ck(mark<=Math.exp(u-d*threshold)*low/top+1e-12);
}
for(const L of [8,16])for(const T of [8,24]){
 const b=4, seen=new Set();
 for(const ij of ['01','02','12'])for(let x=0;x<L;x++)for(let y=0;y<L;y++)
 for(let z=0;z<L;z++)for(let t=0;t<T;t++){
   const p=[x,y,z,t], r=p.map(a=>a%b), lengths=[L,L,L,T];
   const tile=p.map((a,j)=>((a-r[j]+b*lengths[j])%lengths[j])/b);
   const key=ij+';'+r.join(',')+';'+tile.join(',');
   ck(!seen.has(key));seen.add(key);
 }
}
for(const e of [1e-2,1e-4,1e-8]){
 const s=Math.sqrt(e),D=Math.exp(-s),Z=project(1,D*e,D*D,0).Pi;
 ck(Z[0]>.99);
}
console.log(checks+" local cover and positive transfer checks passed");
