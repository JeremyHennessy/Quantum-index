// Exact overlap, signed plateau, and packet-positivity checks.
let n=0; const ok=x=>{if(!x)throw Error("assertion "+n);n++};
let p=0,k=0;
for(let a=0;a<8;a++){const j=a.toString(2).replaceAll("0","").length;const c=(j%2?1:-1)*2**j;if(c>0)p+=c;else k-=c;}
ok(p===14&&k===13);
for(let L=1;L<=24;L++){
 const w=(size,r)=>Math.max(size-Math.abs(r),0); // numerator for each normalized overlap
 const G=r=>w(2*L,r)-w(L,r);
 for(let r=-3*L;r<=3*L;r++){
  let brute=0,large=0;
  for(let i=0;i<L;i++)brute+=i+r>=0&&i+r<L?1:0;
  for(let i=0;i<2*L;i++)large+=i+r>=0&&i+r<2*L?1:0;
  ok(w(L,r)===brute&&w(2*L,r)===large);
  ok(G(r)>=0&&G(r)<=L&&(Math.abs(r)>L||G(r)===L));
 }
 for(let x=-L-1;x<=L+1;x++)for(let y=-L-1;y<=L+1;y++)for(let z=-L-1;z<=L+1;z+=Math.max(L,1)){
  let lhs=0;
  for(let a=0;a<8;a++){
   const xi=[x,y,z];let term=1;
   for(let i=0;i<3;i++)term*=a>>i&1?w(2*L,xi[i]):-w(L,xi[i]);
   lhs+=term;
  }
  ok(lhs===G(x)*G(y)*G(z));
 }
}
// Finite periodic autocorrelation with both signs. Pair counting agrees with
// the norm of the translated packet, even though individual cross terms can be negative.
for(let L=2;L<=14;L++){
 const R=4*L+1,v=Array.from({length:R},(_,i)=>(i*i+7*i+3)%13-6);
 const corr=r=>v.reduce((s,x,j)=>s+x*v[(j+r+R)%R],0);
 for(const b of [L,2*L]){
  let left=0;
  for(let r=1-b;r<b;r++)left+=(b-Math.abs(r))*corr(r);
  let right=0;
  for(let j=0;j<R;j++){let s=0;for(let i=0;i<b;i++)s+=v[(i+j)%R];right+=s*s;}
  ok(left===right&&right>=0);
 }
}
console.log(n+" exact assertions");
