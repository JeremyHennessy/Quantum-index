
let k=0;function ok(x,msg){if(!x)throw Error(msg);k++}
for(const beta of [2,3,5,10,30,100,300,1024]){
 const t=new Float64Array(18*beta+600);
 for(let i=t.length-2;i>=1;i--)t[i]=1/(2*(i+1)/beta+t[i+1]);
 let loss=0;
 for(let n=1;n<=512;n++){
  loss-=Math.log(t[n]);const f=beta*(t[n+1]-t[1])+n;
  ok(Math.abs(f-loss)<=53*loss,'all-label loose log bound');
  ok(Math.abs(f-loss)<=100*n*(n+1)*(n+2)/beta**2+1e-10,'cubic charge');
 }
}
// Exact rational bounds on L, z in the second block, and coefficient R.
const U=(n,d)=>[BigInt(n),BigInt(d)],mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1],sq=a=>mul(a,a),div=(a,b)=>[a[0]*b[1],a[1]*b[0]];
ok(lt(sq(U(9848,1000)),U(97,1))&&lt(U(97,1),sq(U(9856,1000))),'sqrt bracket');
const l=U(7765,10000),u=U(77675,100000),z0=U(212,1000),z1=U(214,1000);
const R=div(add(div(sq(U(894,1000)),mul(U(4,1),l)),mul(U(2,1),sq(z1))),add(U(1,1),sq(z0)));
ok(lt(R,U(335,1000)),'R<.335');
// log(2) < .694 by truncated positive exp series.
const x=U(694,1000);let E=U(1,1),term=U(1,1);
for(let j=1;j<=6;j++){term=div(mul(term,x),U(j,1));E=add(E,term);}
ok(lt(U(2,1),E),'log(2)<.694');
const w=U(22325,100000);const logCostLower=add(w,div(sq(w),U(2,1)));
ok(lt(add(mul(R,x),U(15,1000)),logCostLower),'positive noncommuting defect >.015');
const L=(15+Math.sqrt(97))/32,z=8*(L-.75);
const m=(1-z/2)**2/(4*L*(1+z*z))+2*z*z/(1+z*z);
console.log({checks:k,exact_certified_lower:.015,calibratedDefect:-Math.log(2)*m-Math.log(L)});
