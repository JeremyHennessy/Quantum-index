const ck=(p,m)=>{if(!p)throw Error(m)};
const inds=[0,1,2,3],sq=x=>x*x, dot=(x,y)=>x.reduce((r,v,k)=>r+v*y[k],0);
function form(k,v){
 let A=0,B=0,C=0,S=0;const T=(i,j)=>k[i]*v[j]-k[j]*v[i];
 for(const j of inds){
  let w=0;for(const i of inds){const d=k[i]*T(i,j);A+=d*d;C+=w*d;w+=d;}S+=w*w;
 }
 for(const i of inds)for(const j of inds)if(j>i)for(const h of inds)if(h!==i&&h!==j)B+=sq(k[h]*T(i,j));
 ck(A+2*C===S&&A+B===S&&B===2*C,"closed form identity");
 return [A,B,S];
}
let fixtures=0;
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++)
for(const v of inds.map(i=>inds.map(j=>i===j?1:0))){form([a,b,c,d],v);fixtures++}
ck(form([1,0,0,0],[0,0,1,0]).join()==="1,0,1"&&form([1,1,0,0],[0,0,1,0]).join()==="2,2,4","independence");
ck(12*(3+1)*3===2*3*24,"sphere average numerator");
const Q=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e], inv=([a,b,c,d])=>[a,-b,-c,-d], adj=(q,f)=>Q(Q(q,[0,...f]),inv(q)).slice(1);
const plus=(a,b,s=1)=>a.map((v,i)=>v+s*b[i]);
let compact=[];
for(const e of [.08,.04,.02,.01,.005]){
 const u=inds.map(i=>i===3?[1,0,0,0]:[Math.cos(e),...inds.slice(0,3).map(j=>j===i?Math.sin(e):0)]);
 const F=(i,j)=>Q(Q(Q(u[i],u[j]),inv(u[i])),inv(u[j])).slice(1);
 let g=0,force=0,b=0;
 for(const i of inds){
  let h=[0,0,0];for(const j of inds)h=plus(h,plus(adj(inv(u[j]),F(j,i)),F(j,i),-1));force+=dot(h,h);
  for(const j of inds)if(j>i)for(const k of inds){const d=plus(adj(u[k],F(i,j)),F(i,j),-1);g+=dot(d,d);if(k!==i&&k!==j)b+=dot(d,d);}
 }
 compact.push([e,g/e**6,force/e**6,b/e**6]);
}
const l=compact.at(-1);ck(Math.abs(l[1]-96)<.05&&Math.abs(l[2]-192)<.05&&l[3]<.05,"compact cubic saturation");
console.log({fixtures,compact});
