const unit=1/(10*Math.PI**2), target=unit/24;
function f(x){return 4*(Math.cos(x)-1)**2*(3*Math.cos(x)+2);}
function kt(B,t){let s=0;for(let l=0;l<150;l++){
  const p=l*B;
  s+=(l+1)*((1+t+p/2)**-5+(1+B-t+p/2)**-5+2*(1+(l+1)*B/2)**-5);
 }return unit*s;
}
function integrated(B,R=0){
 const h=2*Math.PI/B,L=Math.log1p(B/2),n=4096,du=L/n;let s=0;
 for(let i=0;i<=n;i++){
  const u=du*i,t=Math.expm1(u);
  const y=t>=R?f(h*t)/(120*h**4)*kt(B,t)*Math.exp(u):0;
  s+=(i===0||i===n?1:i%2?4:2)*y;
 }
 return s*du/3;
}
const points=[]; let count=0;
for(let j=6;j<=15;j++){
 const B=2**j, quotient=(integrated(B*2)-integrated(B))/Math.log(2);
 if(j>=13&&Math.abs(quotient/target-1)>0.015)throw Error("log coefficient control");
 points.push([B,quotient/target]);count++;
}
for(let j=1;j<=300;j++){
 const x=Math.PI*j/300;
 if(Math.abs(f(x)-(5*Math.cos(x)-8*Math.cos(2*x)+3*Math.cos(3*x)))>2e-13)throw Error("kernel algebra");
 count++;
}
console.log(JSON.stringify({count,unit,target,points}));
