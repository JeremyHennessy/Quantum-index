// Verify literal outer supports, the cleared graph identity, and both parameter caps.
const req=(x,s)=>{if(!x)throw Error(s)};
const choose=(n,m)=>{if(m<0||m>n)return 0n;let t=1n;for(let i=1;i<=m;i++)t=t*BigInt(n-i+1)/BigInt(i);return t};
const exp=(v,n)=>v**BigInt(n);
const zero=n=>Array(n+1).fill(0n);
function coefficient(a,c,t,alpha,gamma){
 let v=0n;for(let i=Math.max(0,t-c);i<=Math.min(t,a);i++){
  v+=choose(a,i)*choose(c,t-i)*exp(gamma,i)*exp(-alpha,t-i);
 }return v;
}
function reduced(p,r,q){
 if(p<=q&&r<=q)return [[p,r,0,1n]];
 if(p>q){return Array.from({length:p-q+1},(_,k)=>[q,r+k,p-q-k,choose(p-q,k)*(k%2?-1n:1n)]);}
 return Array.from({length:r-q+1},(_,k)=>[p+k,q,r-q-k,choose(r-q,k)*(k%2?-1n:1n)]);
}
let cases=0,monomials=0,taylor=0,capChecks=0,obstruction=0,dimension=0,highDeg=0;
for(let q=2;q<=7;q++)for(let d=2;d<=2*q+1;d++){
 const j=Math.max(0,d-q-1), n=d+q, l=n+j, g=d+2*q;
 for(let I=1;I<q;I++){
  const K=q-I,a=q+d+I,c=q+K,degMax=a+c;
  for(const [A,b,extraA,extraB] of [[2n,3n,0,0],[-2n,4n,1,1],[3n,-2n,0,2],[1n,5n,2,0]]){
   const alpha=A*(1n+b)+b,gamma=b*(A*(1n+b)-1n),D=alpha+gamma;
   req(D!==0n&&alpha!==0n&&gamma!==0n,"parameter chart fixture");
   const seed0=exp(A,extraA)*exp(b,extraB),f=exp(D,j)*seed0;
   const h=[zero(degMax),zero(degMax)];
   function addTerm(end,p,r,t,coeff){
    req(p<=q&&r<=q&&p+r>=q,'reflected triangle before margins');monomials++;
    const bCost=p+2*r+2*t+(end?d:0)+extraB;
    req(p+r+t+extraA===q+j+extraA&&bCost<=2*(q+j)+d+extraB,'separate parameter caps');capChecks++;
    const X=I+(end?0:d)+p,Y=K+(end?d:0)+r;
    req(X<=a-(end?d:0)&&Y<=c+(end?d:0)&&X+Y>=g&&X+Y<=degMax,'exact outer high support');highDeg++;
    const val=coeff*exp(alpha,p)*exp(gamma,r)*exp(D,t)*seed0*(end?exp(-b,d):1n);
    for(let k=0;k<=X+Y;k++)h[end][k]+=val*coefficient(X,Y,k,alpha,gamma);
   }
   for(let i=0;i<=l;i++){
    const end=i<d?1:0,p=i-(end?0:d),r=l-i-(end?d:0);
    req(p>=0&&r>=0&&p+r===q+j,'covered binary degree');
    for(const [x,y,t,s] of reduced(p,r,q))addTerm(end,x,y,t,-choose(l,i)*s);
   }
   for(let k=0;k<=degMax;k++){
    const v=exp(b*alpha,d)*h[0][k]+exp(-gamma,d)*h[1][k],expected=-exp(b,d)*exp(D,n)*f*coefficient(I,K,k,alpha,gamma);
    req(v===expected,'exact cleared high graph identity');taylor++;
    if(k>q)req(v===0n,'completely canceled after subtracting the low Taylor polynomials');
   }
   cases++;
  }
 }
 for(let k=1;k<=j;k++){
  const deg=n+k-1,i=d-1,t=deg-i;
  req(i<d&&t<d&&choose(deg,i)>0n,'nonzero forbidden middle coefficient');
  for(const [A,b] of [[0n,2n],[3n,-1n],[-7n,-1n]]){
   const alpha=A*(1n+b)+b,gamma=b*(A*(1n+b)-1n);
   req(alpha+gamma===0n&&choose(deg,i)*exp(alpha,i)*exp(gamma,t)!==0n,'cancellable at each prime factor of D');
   obstruction++;
  }
 }
 for(let u=0;u<11;u++)for(let v=0;v<13;v++){
  let after=0;for(let A=0;A<=u;A++)for(let b=0;b<=v;b++)if(A+j<=u&&b+2*j<=v)after++;
  req(after===Math.max(u-j+1,0)*Math.max(v-2*j+1,0),'exact allowed seed dimensions');dimension++;
 }
}
console.log(JSON.stringify({cases,monomials,taylor,capChecks,obstruction,dimension,highDeg}));