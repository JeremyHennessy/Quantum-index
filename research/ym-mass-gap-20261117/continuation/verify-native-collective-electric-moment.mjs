function verify(){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 let moments=0, characters=0, softBounds=0, betaBudget=0, twoCut=0;
 for(let n=0;n<=256;n++){
  let sum=0;const ws=[];for(let j=0;j<=n;j++){const ell=2*j-n;ws.push(ell);sum+=ell*ell;}
  ok(3*sum===(n+1)*n*(n+2),"exact second moment"); moments++;
  for(const t of [1e-5,.001,.01,.05,.125,.5,1,2]){
   const logSum=n*t+Math.log(ws.reduce((acc,m)=>acc+Math.exp((m-n)*t),0)/(n+1));
   const logSinh=x=>x+Math.log(-Math.expm1(-2*x))-Math.log(2);
   const logFormula=logSinh((n+1)*t)-logSinh(t)-Math.log(n+1);
   ok(Math.abs(logFormula-logSum)<=1e-11*Math.max(1,Math.abs(logSum)),"Weyl character");
   ok(logSum+1e-12>=Math.min(n*(n+2)*t*t,n*t)/9,"soft bound");
   characters++;softBounds++;
  }
 }
 for(const b of [1,1.1,2,3,10,32,1000,100000])for(const k of [1,2,4,16,512]){
  const csm=x=>2*Math.sinh(x/2)**2;
  ok(3*b*k*csm(0.5/Math.sqrt(b))<=3*k*csm(.5)*(1+1e-11),"thermal scaled cost");
  betaBudget++;
 }
 for(let L=2;L<=64;L++)for(let p=2;p<=L;p++)if(L<=p*(L-2)) for(let d=1;d*p<=L;d++)for(let g=1;g+d<L;g++){
  const h=L-d-g,ell=L-p*d,x=Math.max(0,ell-p*(h-1));
  const u=p*(g-1)-x,v=p*(h-1)-ell+x;
  ok(x>=0&&x<=ell&&u>=0&&v>=0&&2*p+u+v+L===p*L,"two real blank allocation");
  twoCut++;
 }
 return {moments,characters,softBounds,betaBudget,twoCut};
}
console.log(JSON.stringify(verify()));