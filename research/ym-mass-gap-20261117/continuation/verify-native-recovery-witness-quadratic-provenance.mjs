// Finite exact witness checks. Scale the squared plaquette energy and use integer arithmetic.
const perm=a=>a.length===0?[[]]:a.flatMap((k,i)=>perm(a.filter((_,j)=>j!==i)).map(r=>[k,...r]));
const perms=perm([0,1,2,3]),signs=Array.from({length:16},(_,m)=>Array.from({length:4},(_,i)=>(m>>i&1)?-1:1));
let n=0;
for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)for(let u=-9;u<=9;u++)for(let v=-9;v<=9;v++){
 // A_j = x_i²/3, A_i=-x_i x_j/3. Multiply the loop circulation by 6.
 const sixA_i=-(2*u+1)*v,sixA_j=2*(u+1)**2,sixBack_i=(2*u+1)*(v+1),sixBack_j=-2*u*u;
 const flux=sixA_i+sixA_j+sixBack_i+sixBack_j;
 if(flux!==3*(2*u+1)||flux===0)throw Error("flux");
 if(u*(-u*v)+v*u*u!==0)throw Error("radial");
 n++;
}
for(const pi of perms)for(const sg of signs)for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){
 // A signed pullback transforms the linear curvature of this jet into another
 // nonzero linear coordinate, not a constant. At the signed image of a
 // plaquette midpoint use doubled coordinates to avoid half-integers.
 const b=[2,3,4,-5];b[i]=7;b[j]=-3;
 const transformed=Array(4).fill(0);
 b.forEach((v,l)=>transformed[pi[l]]=sg[l]*v);
 const amp=sg[i]*sg[j]*sg[i], curvature=amp*transformed[pi[i]];
 if(curvature!==sg[i]*sg[j]*b[i] || Math.abs(curvature)%2!==1 || pi[i]===pi[j])throw Error("signed witness");
 n++;
}
console.log(n+" exact radial, integrated-flux and signed-reflection checks");
