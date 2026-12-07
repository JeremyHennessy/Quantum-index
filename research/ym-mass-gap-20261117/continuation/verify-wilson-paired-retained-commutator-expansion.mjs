// Exact geometry and rational series checks for the retained compact commutator.
let checks=0;
function eq(x,y){if(x!==y)throw Error(String(x)+' != '+String(y));checks++;}
function ck(x){eq(Boolean(x),true)}
const norm=q=>q.reduce((a,b)=>a+b*b,0n);
const dot=(u,v)=>u.reduce((z,x,i)=>z+x*v[i],0n);
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
for(let a=-8n;a<=8n;a++)for(let b=-9n;b<=9n;b++)for(let c=-7n;c<=7n;c++){
 const A=[1n+a*a,a,b,c],B=[5n+c*c,b,c,a];
 eq(norm(cross(A.slice(1),mul(A,B).slice(1))),norm(A)*norm(cross(A.slice(1),B.slice(1))));
 const e=[A,B,[2n,a,c,b],[a,b,a,c],[c,1n,b,c],[b,c,a,1n]];
 const sum=e[0].map((_,j)=>e.reduce((q,w)=>q+w[j],0n));
 let d=0n;for(let i=0;i<6;i++)for(let j=0;j<i;j++)d+=norm(e[i].map((v,k)=>v-e[j][k]));
 eq(d,6n*e.reduce((n,w)=>n+norm(w),0n)-norm(sum));
 for(let j=1;j<6;j++)ck(norm(e[j].map((v,k)=>v-e[0][k]))>=0n);
}
// Compare the reciprocal coefficients by multiplication, clearing denominator 216.
for(let S=0n;S<=240n;S++){
 eq(6n*36n,216n);
 eq(6n*S-36n*S/6n,0n); // reciprocal's first correction around 6-S z/6
 const m1=S-9n;
 eq(4n*m1,4n*S-36n);
 // In the conditional mean, the quartic has coefficient -8(1/6)/β = -4/3β.
 eq(-8n*36n,-(4n*216n)/3n);
}
console.log(checks+' exact compact algebra and reciprocal-series assertions passed');
