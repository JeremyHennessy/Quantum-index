let checks=0;
const ok=x=>{if(!x)throw Error("check "+(checks+1));checks++};
const sq=x=>x*x;
const den=32n*32n*32n;
function proxy(x){
 const t=x<0n?-x:x; // grid -128..128; one cubic C1 step over [32,64]
 if(t<=32n)return 0n;
 if(t>=64n)return t*den;
 const y=t-32n;
 return t*(3n*y*y*32n-2n*y*y*y);
}
for(let i=-128n;i<=128n;i++){
 ok(proxy(i)===proxy(-i));
 if(i>=64n)ok(proxy(i)===i*den);
 if(i>=64n&&i<128n)ok(proxy(i+1n)-proxy(i)===den);
 if(i<=-64n)ok(proxy(i)-i*den===-2n*i*den);
}
for(let a=-5n;a<=5n;a++)for(let b=-5n;b<=5n;b++)for(let c=-5n;c<=5n;c++)for(let d=-5n;d<=5n;d++)
 ok(sq(a+b+c+d)<=4n*(sq(a)+sq(b)+sq(c)+sq(d)));
for(let u=1n;u<=8n;u++)for(let lo=1n;lo<=8n;lo++)for(let w=1n;w<=120n;w++){
 if(u*w<lo)continue;
 // (u*w)^(-5) <= u*w/lo^6, after clearing denominators
 ok(lo**6n<=(u*w)**6n);
}
console.log(checks+" exact rational/integers checks");
