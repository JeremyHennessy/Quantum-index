const A=[[2,0,2],[2,2,2],[2,2,2,2]],B=[[2,1,2],[2,3,2],[2,1,1,2]];
const h=n=>n*(n+2);
const ok=(a,b,c)=>a+b+c>=2*Math.max(a,b,c)&&(a+b+c)%2===0;
let checks=0;
for(const z of [A,B]) {
 if(z.flat().reduce((s,n)=>s+h(n),0)!==72)throw Error('Casimir');
 for(let j=0;j<4;j++)for(let rail=0;rail<2;rail++){
  if(!ok(z[rail][j-1]||0,z[rail][j]||0,z[2][j]))throw Error('vertex');
  checks++;
 }
}
const sq=z=>z.flat().reduce((s,n)=>s+h(n)**2,0);
if(sq(B)-sq(A)!==60)throw Error('split');
checks++;
const br=(a,b)=>a[0]*b[1]-a[1]*b[0];
let nonzero=0;
for(let x0=-2;x0<=2;x0++)for(let x1=-2;x1<=2;x1++)
for(let y0=-2;y0<=2;y0++)for(let y1=-2;y1<=2;y1++)
for(let z0=-2;z0<=2;z0++)for(let z1=-2;z1<=2;z1++){
 const x=[x0,x1],y=[y0,y1],z=[z0,z1],sp=[y0+x0,y1+x1],sm=[y0-x0,y1-x1];
 const top=(br(sp,z)**2-br(sm,z)**2)/2;
 const f=v=>br(x,v)*br(v,z)*br(z,x),bot=(f(sp)-f(sm))/2;
 if(top!==2*br(y,z)*br(x,z)||bot!==br(x,y)*br(x,z)*br(z,x))throw Error('spinor');
 if(top&&bot)nonzero++;
 checks++;
}
if(!nonzero)throw Error('zero polynomial');
for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let cv=-5;cv<=5;cv++){
 let d0=0,d1=5;
 let comm=(d0-d1)*a*cv+3*b*(d0-d1)*cv;
 if(comm!==(a+3*b)*(d0-d1)*cv)throw Error('rate');
 checks++;
}
console.log(JSON.stringify({checks,nonzero}));
