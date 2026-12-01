function fixed(x,y,r){
 if(x===0||x===1||r===2)return [y,y];
 const b=(x-y)/(1-x),g=b===0?1:b===1?r:-Math.expm1(r*Math.log(b))/(1-b);
 return [x**(2-r)*y**(r-1),1-(1-x)*g];
}
function bounds(lx,ux,ly,uy,r){
 if(!(r>=2&&0<=lx&&lx<=ux&&ux<=1&&0<=ly&&ly<=uy&&uy<=1))throw Error("invalid intervals");
 const a=Math.max(lx,ly),b=Math.min(ux,Math.sqrt(uy));
 if(a>b)return null;
 const clip=x=>Math.max(a,Math.min(b,x)),xL=clip(Math.sqrt(ly)),xU=clip(uy);
 const yL=Math.max(ly,xL*xL),yU=Math.min(uy,xU);
 return {lower:fixed(xL,yL,r)[0],upper:fixed(xU,yU,r)[1],atLower:[xL,yL],atUpper:[xU,yU]};
}
let checked=0;
for(let j=1;j<=512;j++){
 const z=[0,(j%89)/89,((13*j)%101)/101,1],p=[.22,.18,.35,.25],m=n=>z.reduce((s,x,i)=>s+p[i]*x**n,0);
 const x=m(1),y=m(2),lx=Math.max(0,x-(j%7)/70),ux=Math.min(1,x+(j%9)/90),ly=Math.max(0,y-(j%11)/100),uy=Math.min(1,y+(j%13)/110);
 for(const r of [2,2.5,3,5,17]){
  const b=bounds(lx,ux,ly,uy,r);if(!b||m(r)<b.lower-1e-12||m(r)>b.upper+1e-12)throw Error("original measure excluded");
  const a=Math.max(lx,ly),c=Math.min(ux,Math.sqrt(uy));
  for(let k=0;k<=32;k++){
   const u=a+(c-a)*k/32,v1=Math.max(ly,u*u),v2=Math.min(uy,u);
   if(fixed(u,v1,r)[0]<b.lower-1e-12||fixed(u,v2,r)[1]>b.upper+1e-12)throw Error("box choice");
  }
  checked++;
 }
}
if(bounds(.8,.9,.1,.2,3)!==null)throw Error("infeasibility");
console.log(JSON.stringify({checked,example:bounds(.13,.18,.02,.04,5),ratioEight:bounds(.13,.18,.02,.04,8)}));