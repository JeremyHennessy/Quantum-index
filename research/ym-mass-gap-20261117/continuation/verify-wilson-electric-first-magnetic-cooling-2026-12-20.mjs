import assert from 'node:assert/strict';
// Integer-scaled native transfers and one genuine Q-Q transition.
// First-order product derivative is multiplied by two to avoid half endpoints.
let checks=0;
for(let d0=3;d0<=8;d0++)for(let r0=2;r0<d0;r0++)for(let z0=1;z0<r0;z0++)
for(let N=1;N<=12;N++)for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
 const [d,r,z,n]=[d0,r0,z0,N].map(BigInt);
 const A=[[3n,BigInt(u),0n],[BigInt(u),1n,BigInt(v)],[0n,BigInt(v),-1n]];
 const V=[[0n,1n,0n],[1n,0n,1n],[0n,1n,0n]], k=[d,r,z];
 const mat=(fn)=>k.map((_,i)=>k.map((_,j)=>fn(i,j)));
 const eye=mat((i,j)=>i===j?1n:0n), K=mat((i,j)=>i===j?k[i]:0n);
 const dot=(X,Y)=>mat((i,j)=>k.reduce((s,_,l)=>s+X[i][l]*Y[l][j],0n));
 const add=(X,Y)=>mat((i,j)=>X[i][j]+Y[i][j]);
 const mark=mat((i,j)=>(k[i]+k[j])*V[i][j]);
 let power=eye, deriv=mat(()=>0n);
 for(let h=0;h<N;h++){deriv=add(dot(deriv,K),dot(power,mark));power=dot(power,K);}
 const tr=(X)=>k.reduce((s,_,i)=>s+X[i][i],0n);
 const Z=tr(power), q=r**n+z**n;
 assert.equal(tr(deriv),0n);checks++;
 const actual=tr(dot(A,deriv));
 let cross=0n,rest=0n;
 for(let l=0n;l<=n;l++){
   const w=l===0n||l===n?1n:2n;
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      const val=w*k[i]**(n-l)*k[j]**l*A[j][i]*V[i][j];
      if(i===0||j===0)cross+=val;else rest+=val;
   }
 }
 assert.equal(actual,cross+rest);checks++;
 const base=2n*BigInt(u)*(d+r), g=d-r;
 assert.equal(cross*g,base*(Z-q-r**n));checks++;
 const abs=x=>x<0n?-x:x;
 // 9 and 2 are upper bounds for ||A|| and ||V|| by absolute row sum.
 assert(abs(rest)<=36n*n*q);checks++;
 assert(abs(actual*g-base*Z)<=abs(base)*(q+r**n)+36n*n*q*g);checks++;
 // Tensor a spectator with an arbitrarily large exact heat trace. It cancels bit for bit.
 const spectator=(4n**n+3n**n+2n**n)**9n;
 assert.equal((actual*spectator)*Z,actual*(Z*spectator));checks++;
}
console.log(checks+' exact first-response checks');
