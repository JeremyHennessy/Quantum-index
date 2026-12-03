// Exact combinatorial accounting and quaternion gauge/axial inequality.
let seed=41;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=a=>[a[0],-a[1],-a[2],-a[3]], unit=a=>{const n=Math.sqrt(dot(a,a));return a.map(x=>x/n);};
const chord=a=>Math.hypot(a[0]-1,a[1],a[2],a[3]);
const step=(x,i)=>x.map((v,k)=>v+(i===k)), key=(x,i)=>[...x,i].join(",");
for(const h of [1,2,3,4]) {
 let v=[], E=new Map, gauge=new Map, maxF=0,maxE=0,p=0,t=0;
 for(let a=0;a<=h;a++)for(let b=0;b<=h;b++)for(let c=0;c<=h;c++)for(let d=0;d<=h;d++)v.push([a,b,c,d]);
 for(let x of v)for(let i=0;i<4;i++)if(x[i]<h)E.set(key(x,i),unit([1,...[0,0,0].map(()=>.05*(2*rand()-1))]));
 for(let x of v){let y=[0,0,0,0],z=[1,0,0,0];for(let i=0;i<4;i++)for(let j=0;j<x[i];j++){z=mul(z,E.get(key(y,i)));y=step(y,i);}gauge.set(x.join(","),z);}
 const L=(x,a)=>E.get(key(x,a));
 for(let x of v)for(let i=0;i<4;i++)if(x[i]<h){
  let y=step(x,i), a=mul(mul(gauge.get(x.join(",")),L(x,i)),inv(gauge.get(y.join(","))));
  maxE=Math.max(maxE,chord(a));if(x.slice(i+1).every(z=>z===0)){t++;if(chord(a)>1e-12)throw Error("tree gauge");}
  for(let j=i+1;j<4;j++)if(x[j]<h){p++;const b=mul(mul(mul(L(x,i),L(step(x,i),j)),inv(L(step(x,j),i))),inv(L(x,j)));maxF=Math.max(maxF,chord(b));}
 }
 if(E.size!==4*h*(h+1)**3||p!==6*h*h*(h+1)**2||t!==v.length-1||maxE>3*h*maxF+1e-11)throw Error("geometry");
 console.log({h,vertices:v.length,tree:t,faces:p,independentLinks:E.size-t,chordRatio:maxE/maxF});
}
