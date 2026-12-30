
let tests=0,bridges=0;
function assert(x){if(!x)throw Error("assert "+tests);tests++}
const abs=x=>x<0n?-x:x;
for(let seed=1;seed<=100;seed++){
 // arbitrary 3-state positive endpoint and midpoint kernel, compare actual endpoints vs Haar-free integrated endpoints.
 let K=(j,x,y)=>BigInt(1+(seed*11+j*13+x*17+y*19+x*y*23)%37);
 let paths=[];for(let v=0;v<3**4;v++){let s=Array.from({length:4},(_,j)=>Math.floor(v/3**j)%3);let inner=K(1,s[0],s[1])*K(2,s[1],s[2])*K(3,s[2],s[3]);paths.push({s,inner})}
 let max=37n,min=1n;let B=(max/min)**4n;
 for(let x=0;x<3;x++)for(let y=0;y<3;y++){
  let w=paths.map(({s,inner})=>K(0,x,s[0])*inner*K(4,s[3],y));
  let z=paths.map(({s,inner})=>[0,1,2].reduce((a,i)=>a+K(0,i,s[0]),0n)*inner*[0,1,2].reduce((a,i)=>a+K(4,s[3],i),0n));
  let W=w.reduce((a,b)=>a+b,0n),Z=z.reduce((a,b)=>a+b,0n);
  for(let i=0;i<w.length;i++){assert(w[i]*Z<=B*z[i]*W);assert(z[i]*W<=B*w[i]*Z)}
  bridges++;
 }
}
// central segment with arbitrary simultaneous-swap invariant weight; validate odd-label bias exact ratio.
for(let j=1;j<=100;j++)for(let k=1;k<=50;k++){
 let den=101n,ln=BigInt(j%23-11),rn=BigInt(k%19-9),a=BigInt(j*k+1),b=BigInt(j+7*k+1);
 let probs=[];for(let s of [-1n,1n])for(let t of [-1n,1n])probs.push({s,t,w:(s===t?a:b)*(den+s*ln)*(den+t*rn)});
 for(let {s,t,w} of probs){let v=probs.find(q=>q.s===-s&&q.t===-t).w;
 assert((w-v)*(den*den+s*t*ln*rn)===(w+v)*den*(s*ln+t*rn));assert(abs(w-v)*(den*den-abs(ln*rn))<=(w+v)*den*(abs(ln)+abs(rn)))}
}
console.log("PASS",tests,"exact boundary RN and segment label assertions;",bridges,"endpoint comparisons")
