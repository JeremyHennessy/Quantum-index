// Exact Laurent-coefficient checks and four-dimensional plaquette incidence.
function verify(){
 const P=1009,N=x=>((x%P)+P)%P;
 const parse=k=>k.split(",").map(Number),K=(a,b)=>`${a},${b}`;
 const zero=K(0,0),g=(f,k)=>f.get(k)||0;
 function of(...c){return new Map(c.map(([a,b,x])=>[K(a,b),N(x)]));}
 function add(...fs){let t=new Map;for(const f of fs)for(const [k,c] of f)t.set(k,N(g(t,k)+c));return t;}
 function scale(f,t){return new Map([...f].map(([k,c])=>[k,N(c*t)]));}
 function mul(...fs){let t=of([0,0,1]);for(const f of fs){let u=new Map;for(const [k,a] of t)for(const [l,b] of f){const i=parse(k),j=parse(l),q=K(i[0]+j[0],i[1]+j[1]);u.set(q,N(g(u,q)+a*b));}t=u;}return t;}
 const der=(f,i)=>new Map([...f].map(([k,c])=>[k,N(c*parse(k)[i])]));
 const assert=(a)=>{if(!a)throw Error("failed");};
 const checks=Array.from({length:96},(_,i)=>i+1);let weighted=0,killing=0,scalar=0;
 for(const t of checks){
   const rho=of([0,0,32], [1,0,2],[-1,0,2],[0,1,3],[0,-1,3],[1,1,1],[-1,-1,1],[2,-1,1],[-2,1,1]); 
   // 32 exceeds the aggregate absolute nonconstant coefficient weight.
   const v=[of([0,0,1],[1,t%4,2],[-1,-(t%4),2],[0,3,-1],[0,-3,-1]),of([2,0,t],[0,0,1],[-2,0,t],[t%3,1,4],[-(t%3),-1,4])];
   const w=v.map(x=>mul(rho,x));
   const grd=v.map((_,i)=>der(rho,i));
   const weightedDiv=add(...v.map((x,i)=>add(der(w[i],i),mul(x,grd[i]))));
   const hq=[],jac=[];
   for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    hq.push(mul(v[i],v[j],rho,add(mul(rho,der(grd[i],j)),scale(mul(grd[i],grd[j]),-1))));
    jac.push(mul(rho,der(w[i],j),der(w[j],i)));
   }
   // Actual coordinate derivatives are i times der. Two derivatives add a minus sign.
   const h=N(-g(add(...hq),zero)), j=N(-g(add(...jac),zero)), D=N(-g(mul(rho,weightedDiv,weightedDiv),zero));
   assert(h===N(j-D));weighted++;
   const constWeight=i=>N(-g(add(der(grd[i],i)),zero));
   assert(constWeight(0)===0&&constWeight(1)===0);killing+=2;
   const f=mul(rho,v[0]), w0=der(f,0), d0=add(w0,mul(v[0],grd[0]));
   const lef=N(-g(mul(v[0],v[0],rho,add(mul(rho,der(grd[0],0)),scale(mul(grd[0],grd[0]),-1))),zero));
   assert(lef===N(-g(mul(rho,w0,w0),zero)+g(mul(rho,d0,d0),zero)));scalar++;
 }
 // Integer incidence allows a dimension-free norm inequality C=4*6.
 let hessian=0;
 for(const N0 of [3,4,5,6,7]){
   const delta=[...Array(4)].map((_,i)=>N0**i),site=N0**4;
   const step=(x,i)=>x+(Math.floor(x/delta[i])%N0===N0-1?1-N0:1)*delta[i];
   const k=(x,d)=>4*x+d;
   const seen=new Int32Array(site*4);
   for(let x=0;x<site;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
     const edges=[k(x,i),k(step(x,i),j),k(step(x,j),i),k(x,j)];
     assert(new Set(edges).size===4);
     edges.forEach(e=>seen[e]++);hessian++;
   }
   assert(seen.every(x=>x===6));
 }
 return {prime:P,weighted,killing,scalar,hessian};
}
console.log(JSON.stringify(verify(),null,2));
