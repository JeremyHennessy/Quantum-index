let checks=0;const ok=b=>{if(!b)throw Error("assert "+checks);checks++};
// multiply precision by 6; invert the upper 2x2 block and check the Schur complement.
ok(35*35-1===1224);ok(36*204-6*35===6*1189);
const h=[[35,-1,-6],[-1,35,0],[-6,0,36]];
for(let a=-10;a<=10;a++)for(let c=-5;c<=5;c++)for(let d=-5;d<=5;d++){
 const z=[a,-a,2*a],rhs=[24*a,-36*a,66*a];
 ok(h.every((r,i)=>r.reduce((s,x,j)=>s+x*z[j],0)===rhs[i]));
 const v=[a,-a,c,-c,d,-d];let S=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)S+=(v[i]-v[j])**2;
 ok(S===12*(a*a+c*c+d*d));
}
// exact positive normal moment fixture: one-dimensional 0, ±sqrt(3) with
// weights 4,1,1 over 6 matches standardized moments through fourth order.
// Expand its tensor product with symbolic weight; the odd terms cancel.
for(let a=-3;a<=3;a++)for(let v=1;v<5;v++)for(let l=-3;l<=3;l++){
 const m=[6,0,6*v,0,18*v*v];
 for(const [p,r] of [[2,l],[3,-l],[4,2*l]]){
  const mu=-p;const p1=mu*6+a*m[2];
  const p2=mu*mu*6+2*mu*a*m[2]+r*r*m[2]+a*a*m[4];
  ok(6*p2-p1*p1===36*(r*r*v+2*a*a*v*v));
  ok(3*(6*p2-p1*p1)===36*(3*r*r*v+6*a*a*v*v));
 }
}
console.log(checks+" exact assertions");
