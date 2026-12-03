import assert from 'node:assert/strict';
let checks=0;const ck=v=>{assert.ok(v);checks++;};
function variance(p,x){let a=0,b=0,z=0;for(let i=0;i<p.length;i++){z+=p[i];a+=p[i]*x[i];b+=p[i]*x[i]**2;}
return z?b/z-(a/z)**2:0;}
for(let t=1;t<=150;t++){
 const X=[-1,-.2,.3,1],Y=[-1,-.1,.4,1], f=X.map(x=>Math.sin((t+1)*x));
 const K=.2+(t%8)/2;
 const m=X.map((x,i)=>Y.map((y,j)=>(1+(i+t)%7)*(1+(j+t)%4)*Math.exp(K*x*y)));
 const z=m.flat().reduce((a,b)=>a+b,0);for(const row of m)for(let j=0;j<Y.length;j++)row[j]/=z;
 let full=0,good=0,p=0;
 for(let j=0;j<Y.length;j++){
   const col=m.map(x=>x[j]), sum=col.reduce((a,b)=>a+b,0);
   full+=sum*variance(col,f);
   if(j===0||j===3)continue;
   const q=col.map((v,i)=>(i===1||i===2)?v:0), ss=q.reduce((a,b)=>a+b,0);
   good+=ss*variance(q,f);p+=ss;
 }
 ck(good<=full+1e-12);
 const row=m.map((q,i)=>(i===1||i===2)?q[1]+q[2]:0);
 const k=K*Math.abs(X[2]-X[1])*Math.abs(Y[2]-Y[1])/4;
 ck(p*variance(row,f)<=Math.cosh(k)**2*good+1e-12);
}
console.log(checks+" conditional product-cap and variance checks passed");
