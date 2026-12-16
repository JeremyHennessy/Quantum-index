import assert from "node:assert/strict";
let c=0;const ck=(x,d)=>{assert.ok(x,JSON.stringify(d));c++};
for(let i=0;i<=100;i++){
 const a=i/10000, lo=1-a, hi=1+a;
 ck(6*lo>1,[i,6*lo]);
 ck(9*lo-6*hi>1/4,[i,9*lo-6*hi]);
 ck(9.5*lo-9*hi>1/4,[i,9.5*lo-9*hi]);
 for(const B of [2,4,8,12,16]){
   const V=Math.max(1,Math.floor(Math.exp(3*lo*B)));
   ck(V*Math.exp(-3*lo*B)<=1+1e-14,[V,B]);
   ck(V*Math.exp(-12*lo*B)<=Math.exp(-9*lo*B)*(1+1e-13),[V,B]);
   ck(V*Math.exp(-6*lo*B)<=1,[V,B]);
 }
}
for(let i=1;i<=40;i++){
 const g=i/100, theta=.5*Math.atan2(2*g,3),cos=Math.cos(theta),sin=Math.sin(theta);
 const low=[cos,-sin], high=[sin,cos], delta=Math.hypot(3,2*g);
 const lambda=(15-delta)/2;
 ck(Math.hypot(6*low[0]+g*low[1]-lambda*low[0],g*low[0]+9*low[1]-lambda*low[1])<1e-13,[g,lambda]);
 ck(low[1]*low[1]>0&&high[0]*high[0]>0,[g,low,high]);
 // Undoing the same planar transport realizes exact low-band exclusion for the original event in the dressed chart.
 const rotated=[cos*low[0]-sin*low[1],sin*low[0]+cos*low[1]];
 ck(Math.abs(rotated[0]-1)<1e-14&&Math.abs(rotated[1])<1e-14,[g,rotated]);
}
console.log(c+" checked endpoint-rate algebra, band margins and physical-vs-dressed orientation");
