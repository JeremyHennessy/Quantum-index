// Exact algebra and geometry; no claim of direct Wilson numerical simulation.
let checks=0; function check(v,label){checks++;if(!v)throw Error(label)}
// Two transverse xy faces per plane, x=0..2, y=0..1, and planar
// xz crossing face over the edge from (0,0) to (1,0) per interface.
const edge=(a,b)=>[a.join(','),b.join(',')].sort().join('|');
const loop=q=>q.map((v,i)=>edge(v,q[(i+1)%q.length]));
for(let L=2;L<=96;L++){
 const flips=new Set(), faces=[];
 for(let z=0;z<L;z++){
  for(let x=0;x<2;x++){
   faces.push(loop([[x,0,z],[x+1,0,z],[x+1,1,z],[x,1,z]]));
   flips.add(edge([x,1,z],[x+1,1,z]));
  }
  if(z+1<L){
    faces.push(loop([[0,0,z],[1,0,z],[1,0,z+1],[0,0,z+1]]));
    flips.add(edge([0,0,z],[0,0,z+1]));
  }
 }
 for(const list of faces)check(list.filter(x=>flips.has(x)).length===1,'one flip per native face');
}
// Paired original loop weights Z->-Z. Use e^-gA=rational r for one state
// and inverse for partner. Common integer denominator removes all rounding.
for(let q=2n;q<=36n;q++)for(let d=1n;d<q;d++)for(let k=1n;k<=28n;k++){
 const p=q+d;
 const sum=p*p+q*q, product=p*q;
 // Reference even observation sees two orientations with same prior.
 // Another (fixed) exterior pair has exponent A=0 and reference k.
 const thetaN=k*sum,thetaD=2n*k*product;
 const refFineN=2n*product,refFineD=2n*product;
 const fine1=sum*refFineD,fine0=refFineN*2n*product;
 check(fine1>=fine0,'positive even density');
 const combinedN=thetaN+refFineN,combinedD=thetaD+refFineD;
 check(combinedN>=combinedD,'coarse cosh expectation >= 1');
 check(combinedN*(2n*product)<=combinedD*sum,'coarse cosh expectation <= max');
}
// s=(1+g*t) exact on the fixture, s+s^-1-2=(s-1)^2/s.
// Multiply the exact kernel by g^4 on each test to verify squared sensitivity.
for(let h=2n;h<=220n;h++)for(let t=0n;t<20n;t++){
 const p=h+t,q=h;
 const num=p*p+q*q-2n*p*q,den=p*q;
 check(num===t*t,'quadratic kernel numerator with exact cancellation');
 const scaledDen=den*h**4n;
 check(scaledDen>=h**6n,'upper g^6 times t^2');
 if(t<=h)check(scaledDen<=2n*h**6n,'lower g^6 times t^2');
}
console.log(JSON.stringify({checks,passed:true}));
