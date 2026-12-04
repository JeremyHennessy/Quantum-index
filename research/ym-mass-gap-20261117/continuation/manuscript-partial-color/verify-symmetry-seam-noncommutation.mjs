import assert from 'node:assert/strict';
let n=0;const ok=x=>{assert.ok(x);n++};const eq=(x,y)=>{assert.equal(x,y);n++};
const q=[...Array(6)].flatMap((_,i)=>[...Array(6)].map((_,j)=>[i,j]).filter(([i,j])=>i<j&&Math.floor(i/2)!==Math.floor(j/2)));
eq(q.length,12);
let min=12;
for(let S=1;S<63;S++){
 const crossing=q.filter(([i,j])=>((S>>i)&1)!==((S>>j)&1));
 const k=crossing.length; min=Math.min(min,k);ok(k>0);eq(k,q.filter(([i,j])=>(((63^S)>>i)&1)!==(((63^S)>>j)&1)).length);
 for(const z of [0,1,2,3,4,5,6]){
  // Units of angle pi/3, outgoing selected links use z.
  let changes=0;
  for(const [i,j] of q){let u=(z*(((S>>i)&1)-((S>>j)&1))+12)%6;if(u!==0){changes++;ok(u===z||u===6-z)}}
  eq(changes,z%6===0?0:k);
 }
}
eq(min,4);
const mult=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
for(let a=1n;a<=20n;a++)for(let d=1n;d<=20n;d++)for(let c=1n;c<=10n;c++)if(a*d>c*c){
 const A=[a,c,c,d],A2=mult(A,A);eq(A2[0]-a*a,c*c);eq(A2[3]-d*d,c*c);
 let power=A2;
 for(let k=2n;k<=9n;k++){ok(power[0]>a**k&&power[3]>d**k);power=mult(power,A);}
}
console.log(n+' exact star and return checks');
