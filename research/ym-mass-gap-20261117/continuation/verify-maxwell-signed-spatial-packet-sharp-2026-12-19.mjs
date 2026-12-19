// node verify-maxwell-signed-spatial-packet-sharp-2026-12-19.mjs
const add=([a,b],[c,d])=>[a*d+c*b,b*d],mul=([a,b],[c,d])=>[a*c,b*d];
const f=(a,b=1n)=>[a,b], sub=(a,[b,c])=>add(a,f(-b,c));
const pow=([a,b],p)=>[a**BigInt(p),b**BigInt(p)];
const sum=a=>a.reduce(add,f(0n)),eq=([a,b],[c,d])=>a*d===b*c;
const le=([a,b],[c,d])=>a*d<=b*c;
const ok=(v,label)=>{if(!v)throw Error(label)};
let angular=0,radial=0;
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const dot=(v,w)=>v.reduce((a,n,i)=>a+n*w[i],0n);
for(let u=-24n;u<=24n;u++)for(let v=1n;v<=24n;v++){
 const D=u*u+v*v,c=v*v-u*u,s=2n*u*v,p=[0n,0n,D],q=[s,0n,c];
 const e=[0n,D,0n],pBasis=[e,cross(p,e).map(j=>j/D)],qBasis=[e,cross(q,e).map(j=>j/D)];
 const M=pBasis.map(a=>qBasis.map(b=>dot(a,b)-dot(cross(p,a),cross(q,b))/(D*D)));
 ok(M.flat().reduce((a,b)=>a+b*b,0n)===2n*D*D*(D-c)**2n,"actual tensor pair");
 angular++;
}
for(let eta=1n;eta<=30n;eta++)for(let k=0n;k<=91n;k++){
 const e=f(eta),P=f(k*eta,45n),hi=f(2n*eta);
 if(!le(P,hi))continue;
 const lo=le(P,e)?e:P,g=s=>pow(sub(pow(s,2),pow(P,2)),2);
 const ant=s=>sum([mul(f(1n,5n),pow(s,5)),mul(f(-2n,3n),mul(pow(P,2),pow(s,3))),mul(pow(P,4),s)]);
 const direct=sub(ant(hi),ant(lo)),h=mul(sub(hi,lo),f(1n,4n));
 const vals=[7n,32n,12n,32n,7n].map((b,k)=>{const t=add(lo,mul(f(BigInt(k)),h));return mul(f(b),g(t));});
 const closed=mul(mul(sub(hi,lo),f(1n,90n)),sum(vals));
 ok(eq(direct,closed),"Boole quartic exact check");radial++;
 const atZero=f(31n*eta**5n,5n);
 ok(le(f(0n),direct) && le(direct,atZero),"global momentum support cap");radial++;
 if(le(P,e)){
  ok(eq(sub(atZero,direct),sub(mul(f(14n*eta**3n,3n),pow(P,2)),mul(e,pow(P,4)))),"exact small momentum contrast");radial++;
 }
 if(le(mul(f(2n),P),e)){
  ok(le(mul(f(9n,16n),atZero),direct),"uniform subwave lower bound");radial++;
 }
}
console.log({angular,radial});
