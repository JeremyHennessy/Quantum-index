// Integer stereographic quaternion check of exact gradient norm and incidence factor.
let checks=0;function ck(x){checks++;if(!x)throw Error("failed "+checks)}
for(let x=-14;x<=14;x++)for(let y=-14;y<=14;y++)for(let z=-14;z<=14;z++){let S=BigInt(x*x+y*y+z*z),den=1n+S,c=1n-S,a=BigInt(2*x),b=BigInt(2*y),d=BigInt(2*z),h=den-c;ck(c*c+a*a+b*b+d*d===den*den);ck(a*a+b*b+d*d===h*(2n*den-h));ck(a*a+b*b+d*d<=2n*h*den);}
for(let deg=1;deg<=4;deg++)for(let a=0;a<10;a++)for(let b=0;b<10;b++){const v=Array.from({length:deg},(_,i)=>[a-i,b+i,i-2]);let sum=[0,0,0].map((_,k)=>v.reduce((t,x)=>t+x[k],0));ck(sum.reduce((t,x)=>t+x*x,0)<=deg*v.flat().reduce((t,x)=>t+x*x,0));}
console.log("Quaternion Casimir gradient and incidence Cauchy:",checks,"exact checks PASS");
