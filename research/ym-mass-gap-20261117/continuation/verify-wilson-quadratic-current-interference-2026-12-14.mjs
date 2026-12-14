// Exact geometry and independent finite checks of the reflected mixed-current estimate.
const assert=(v,m)=>{if(!v)throw Error(m)};
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], add=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b],scale=([a,b],r)=>[a*r,b*r],expo=x=>[Math.cos(x),Math.sin(x)],norm=([a,b])=>Math.hypot(a,b);
let phase=0,reflection=0,controls=0,power=0;
for(const L of [6,8,12])for(let a=-L/2;a<L/2;a++)for(let b=-L/2;b<L/2;b++){
 const u=2*Math.PI*a/L,v=2*Math.PI*b/L;
 const g=scale(mul(add([1,0],expo(u)),add([1,0],neg(expo(v)))),-.25);
 const centered=mul([0,Math.cos(u/2)*Math.sin(v/2)],expo((u+v)/2));
 assert(norm(add(g,neg(centered)))<1e-14,"face-centered current phase");phase++;
}
for(const L of [6,8,10,12])for(let i=-L/2;i<L/2;i++)for(let j=-L/2;j<L/2;j++){
 const k=2*Math.PI*i/L,ell=2*Math.PI*j/L;let plus=[0,0],minus=[0,0],moment=0;
 for(let y=0;y<L;y++)for(let r=.5;r<L/2;r++){
  let c=[Math.sin(y+r),Math.cos(y*2+r)];
  plus=add(plus,mul(c,add(expo(y*ell+k*r),neg(expo(y*ell-k*r)))));
  minus=add(minus,mul(c,add(expo(y*ell-k*r),neg(expo(y*ell+k*r)))));
  moment+=2*r*norm(c);
 }
 assert(norm(add(plus,minus))<1e-13&&norm(plus)<=Math.abs(k)*moment+1e-12,"odd signed half-lattice moment");reflection++;
}
for(const eta of [-.55,.23]){
 for(const L of [6,8,10])for(let a=0;a<L;a++){
  const k=2*Math.PI*a/L;
  // Three translated scalar coefficients and independently assigned two bond currents.
  const A=scale(add([2,0],neg(add(expo(k),expo(-k)))),eta);
  const J=scale(add(expo(k/2),neg(expo(-k/2))),eta);
  const div=mul(add(expo(-k/2),neg(expo(k/2))),J);
  assert(norm(add(A,neg(div)))<1e-14,"independent local Ward array");
  assert(Math.abs(A[0]-eta*4*Math.sin(k/2)**2)<1e-14,"signed interference sharp");controls++;
 }
}
for(const T of [0,.4,1.7,4,12])for(const g of [.01,.3,1,2]){
 const d0=3*(1+g*T)**3;let one=0;
 for(let r=1;r<=Math.floor(d0);r++)one+=r*(26*r*r+2); // sup-norm 3-D shells
 assert(one<=1000*(1+g*T)**12,"thermal core spatial moment");
 let two=0;for(let r=1;r<=Math.floor(d0);r++)two+=r*r*(26*r*r+2);
 assert(Math.sqrt(two)<=200*(1+g*T)**7.5,"Bessel core spatial moment");power++;
}
console.log(JSON.stringify({phase,reflection,controls,power}));
