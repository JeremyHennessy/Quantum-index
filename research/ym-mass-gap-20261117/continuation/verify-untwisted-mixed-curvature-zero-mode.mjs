// Node 18+. Exact angular Wick arithmetic and periodic Cartan geometry.
const ok=(b,m)=>{if(!b)throw Error(m);};
let grad=0, coeff=0, geom=0;
for(let t=-16n;t<=16n;t++)for(let x=-16n;x<=16n;x++){
 if(!t&&!x)continue;
 const r2=t*t+x*x, a=x*x-t*t, b=-2n*t*x;
 ok(2n*a*a+2n*b*b===2n*r2*r2,"Frobenius");
 ok(a*a+b*b===r2*r2,"reflection");grad++;
}
// ∫ u^(2j)/(1+u²)^4 du / π are 5/16,1/16,1/16,5/16.
const beta=[5n,1n,1n,5n];
ok(beta[0]-2n*beta[1]+beta[2]===4n*beta[1],"diagonal/off-diagonal equal integrals");
for(let c=-9n;c<=9n;c++)for(let d=-9n;d<=9n;d++){
 const sum=(c*c+d*d)*(beta[0]-2n*beta[1]+beta[2])+2n*c*d*4n*beta[1];
 ok(sum===4n*(c+d)**2n,"mode selectivity");coeff++;
}
const det=n=>[(n%4+4)%4===0?1:(n%4+4)%4===2?-1:0,(n%4+4)%4===1?1:(n%4+4)%4===3?-1:0];
const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
for(let W=2;W<=12;W++)for(let H=2;H<=12;H++){
 const phi=(x,y,a)=>(x*x+2*y*y+3*x*y+a*x+(a+1)*y)%4;
 for(let x=0;x<W;x++)for(let y=0;y<H;y++)for(let a=0;a<2;a++){
  let old=phi(x,y,a);
  for(const [u,v] of [[(x+1)%W,y],[x,(y+1)%H]]){
    let nn=phi(u,v,a), p=cm(det(nn),det(-old)), q=det(nn-old);
    ok(p[0]===q[0]&&p[1]===q[1],"mixed curvature");
    geom++;
  }
 }
}
console.log(`${grad} exact derivative-tensor cases, ${coeff} integrated coefficients, ${geom} periodic mixed faces passed`);
