// Exact finite-field nested cochain checks (2D cell-complex fixture, not the 4D bound).
const prime=1000003, mod=x=>((x%prime)+prime)%prime;
const dot=(x,y)=>x.reduce((s,a,i)=>mod(s+a*y[i]),0);
const inv=x=>{let p=prime-2,a=x,b=1;while(p){if(p%2)b=mod(b*a);a=mod(a*a);p=Math.floor(p/2);}return b;};
function minus(x,y){return x.map((a,i)=>mod(a-y[i]));}
const eq=(x,y)=>x.every((a,i)=>a===y[i]),assert=(x,s)=>{if(!x)throw Error(s);};
function projectors(cols){
 const basis=[],norm=[];
 function proj(z){const out=z.map(()=>0);for(let j=0;j<basis.length;j++){const b=basis[j],f=mod(dot(b,z)*norm[j]);for(let k=0;k<b.length;k++)out[k]=mod(out[k]+f*b[k]);}return out;}
 for(const c of cols){const w=minus(c,proj(c));if(!w.some(Boolean))continue;const n=dot(w,w);assert(n,"singular finite-field diagonal");basis.push(w);norm.push(inv(n));}
 return proj;
}
let projections=0,gradients=0,disjoint=0;
for(let n=6;n<=11;n++){
 const N=n*n,zero=()=>Array(N).fill(0);
 const layouts=(u,v,h)=>{
  const result=[];
  const inside=(x,y)=>x>u&&x<u+h&&y>v&&y<v+h;
  for(let j=0;j<2;j++)for(let x=u;x<=u+h-(j===0?1:0);x++)for(let y=v;y<=v+h-(j===1?1:0);y++){
   const dx=(j===0?1:0),dy=1-dx,X=x+dx,Y=y+dy,w=zero();
   const put=(a,b,z)=>{if(a>=0&&a<n&&b>=0&&b<n)w[a+n*b]=mod(z);};
   if(j===0){put(x,y,1);put(x,y-1,-1);}else{put(x-1,y,1);put(x,y,-1);}
   result.push({x,y,X,Y,w,free:inside(x,y)||inside(X,Y)});
  }
  return result;
 };
 const outer=layouts(0,0,n),po=projectors(outer.filter(e=>e.free).map(e=>e.w));
 for(let h=3;h<=n-2;h++){
  const inner=layouts(1,1,h),pi=projectors(inner.filter(e=>e.free).map(e=>e.w)),d=z=>minus(po(z),pi(z));
  for(let i=0;i<N;i++){
   const e=zero();e[i]=1;
   assert(eq(po(pi(e)),pi(e))&&eq(pi(po(e)),pi(e))&&eq(d(d(e)),d(e)),"nested projection");projections++;
  }
  for(let l=0;l<38;l++){
   const g=(x,y)=>mod((x+7)*(y+5)*(l+3)+(x+l)**3+11*y*y);
   const boundary=zero(),full=zero();
   for(const e of inner){const a=mod(g(e.x,e.y)-g(e.X,e.Y));for(let j=0;j<N;j++){full[j]=mod(full[j]+a*e.w[j]);if(!e.free)boundary[j]=mod(boundary[j]+a*e.w[j]);}}
   // Outside-I curl of the chosen zero edge extension is not used: retain I faces only.
   for(let j=0;j<N;j++)if(j%n<1||j%n>=1+h||Math.floor(j/n)<1||Math.floor(j/n)>=1+h){boundary[j]=0;full[j]=0;}
   assert(!full.some(Boolean)&&eq(boundary,pi(boundary)),"boundary-only gradient curl projected out");gradients++;
  }
 }
 if(n>=8){
  const a=layouts(1,1,3).filter(e=>e.free).map(e=>e.w),b=layouts(n-4,n-4,3).filter(e=>e.free).map(e=>e.w),p=projectors(a),q=projectors(b);
  for(let i=0;i<N;i++){
   const e=zero();e[i]=1;
   assert(!p(q(e)).some(Boolean)&&!q(p(e)).some(Boolean),"disjoint fluctuation ranges");disjoint++;
  }
 }
}
console.log(JSON.stringify({projections,gradients,disjoint}));

