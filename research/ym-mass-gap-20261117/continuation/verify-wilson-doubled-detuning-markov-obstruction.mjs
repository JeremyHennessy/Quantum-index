// Exact integer fixture: symmetry of a positive stochastic P does not make its doubled
// detuning damper a positive map in the configuration coordinates.
let checks=0;const ck=b=>{if(!b)throw Error("failed "+checks);checks++};
for(let n=3;n<=12;n++){
 const m=n*n, coord=i=>[Math.floor(i/n),i%n];
 const f=i=>i===0?1:i===1?-1:0;
 const h=Array.from({length:m},(_,i)=>{const [x,y]=coord(i);return f(x)*f(y)});
 const h2=h.map(v=>v*v);
 for(let den=2;den<=11;den++)for(let num=1;num<den;num++){
   const scale=den*n*n;
   const D=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>{
    const [x,y]=coord(i),[z,w]=coord(j);
    const a=x===z?1:0,b=y===w?1:0;
    return scale*a*b-(den-num)*(n*(a+b)-2);
   }));
   const sum=v=>v.reduce((a,b)=>a+b,0);
   const app=v=>D.map(r=>sum(r.map((x,i)=>x*v[i])));
   ck(D.every(r=>sum(r)===scale));
   ck(D.some(r=>r.some(v=>v<0)));
   ck(app(h).every((v,i)=>v===scale*h[i]));
   const diff=app(h2).map((v,i)=>v-scale*h2[i]);
   ck(sum(diff)===0);
   ck(diff.some(v=>v<0));
   const test=h.map((_,i)=>{const [x]=coord(i);return n*f(x)**2-2});
   const norm=Math.max(...test.map(Math.abs));
   const pair=-sum(diff.map((v,i)=>v*test[i]));
   ck(pair>0);
   ck(2*norm*sum(diff.filter(v=>v<0).map(v=>-v))>=pair);
   const a=diff.findIndex(v=>v<0);
   const nonneg=h.map(v=>(v-h[a])**2);
   ck(app(nonneg)[a]===diff[a]&&diff[a]<0);
 }
}
console.log({checks});
