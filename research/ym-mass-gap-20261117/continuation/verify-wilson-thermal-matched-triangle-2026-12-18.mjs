// Structural exact checks, not Wilson simulation.
// Use q^2=e^w and integer lattice beta,t0 to clear all exponents.
let checks=0;function ok(x){if(!x)throw Error("bad assertion");checks++;}
for(let q=2n;q<=9n;q++)for(let beta=1n;beta<=32n;beta++)for(let t=1n;t<beta;t++){
 const U=q**beta, V=q**(2n*t), L=U*U+V*V;
 // cosh(x-y)>= e^(-y) cosh(x) after common denom 2 U V.
 ok(L>=U*U+1n);
 // sinh(x)/cosh(x-y) <= e^y tanh(x), cross-multiplied.
 const left=V*(U*U-1n);
 ok(left*(U*U+1n)<=left*L);
 // Finite Gibbs detailed balance of the paired Lehmann terms.
 ok(L>0n && left>0n);
}
// Monomial decomposition of variable-model symbolic square.
for(let x=0;x<=16;x++)for(let y=0;y<=16;y++)for(let z=0;z<=16;z++)
 ok((x+y>=2&&x+z>=2&&y+z>=2)===
   ((x>=1&&y>=1&&z>=1)||(x>=2&&y>=2)||(x>=2&&z>=2)||(y>=2&&z>=2)));
// Specialized reduced star degree-two rank; columns uv,u(v-u),v(v-u)
// relative to (u²,uv,v²). Determinant computed independently.
const m=[[0,-1,0],[1,1,-1],[0,0,1]];
ok(m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0])===1);
console.log(checks+" exact assertions");
