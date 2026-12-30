
let tests=0;for(let b=-20;b<=20;b++)for(let d=-20;d<=20;d++)for(let r=-12;r<=12;r++){
 // multiply by 8 to avoid denominators
 const lhs=8*(-2*b*b-(2*d+r)*b)-4*d*(d+r);
 const rhs= -((4*b+2*d+r)**2)+r*r;
 if(lhs!==rhs)throw Error("square");tests++;
}
console.log("PASS",tests,"exact adaptive divergence square identities")
