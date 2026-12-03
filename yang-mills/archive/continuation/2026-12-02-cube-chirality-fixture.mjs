/* Exact Wick minor sum and compact conditional chirality checks. */
const assert=(v,m)=>{if(!v)throw Error(m);};
const C=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]];
const det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
let numerator=0;
for(const I of C)for(const J of C)numerator+=det(I.map(i=>J.map(j=>i===j?5:-1)));
assert(6*numerator===8*6**3,"exact Wick expectation 8");
const qmul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const e=(v,t)=>{const n=Math.hypot(...v);return n?[Math.cos(t*n),...v.map(y=>y*Math.sin(t*n)/n)]:[1,0,0,0];};
const x=[[1,0,0],[0,1,0],[0,0,1],[0,0,0]],p=t=>x.map(v=>e(v,t)).reverse().reduce(qmul,[1,0,0,0])[0];
function mu(k){const n=8192,a=Math.sqrt(1+k),end=Math.min(22,Math.PI*a);let z=0,h=0;for(let i=0;i<n;i++){const t=(i+.5)*end/(n*a);const w=Math.sin(t)**2*Math.exp(-2*k*Math.sin(t/2)**2);z+=w;h+=w*Math.cos(t);}return h/z;}
for(const b of [100,400,1000,4000]){
 const t=1/Math.sqrt(b), hp=Math.sqrt((1+p(t))/2),hm=Math.sqrt((1+p(-t))/2);
 const diff=Math.sqrt(b)*b*(hm*mu(2*b*hm)-hp*mu(2*b*hp));
 assert(Math.abs(diff+.5)<.55/b,"odd conditional coefficient");
 console.log(JSON.stringify({b,diff}));
}
